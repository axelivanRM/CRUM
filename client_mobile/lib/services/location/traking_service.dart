import 'dart:async';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:crum_mobile/services/auth/session.dart';
import 'package:geolocator/geolocator.dart';
import 'package:crum_mobile/services/sockets/socket.dart';
import 'package:crum_mobile/services/location/get_current_position.dart';

class TrakingService {
static Timer? _timer;
static Duration _interval = const Duration(minutes: 1);
static StreamSubscription<Position>? _positionSubscription;
static double _distance = 50;

//Get ambulance data to send backend
static Map<String, dynamic>? buildAmbulancePayload({
    required AmbulanceDataProvider provider,
  }) {
    if (!provider.hasLocationPermission) return null;
    if (!provider.locationService.hasLocation) return null;

    final user = Session.user;
    if (user == null) return null;

    final details = user.details;
    if (details == null) return null;

    return {
      'data': {
        'id': user.id,
        'licensePlate': details['license_plate'],
        'ambulanceType': details['ambulance_type'],
        'operationalBase': details['operational_base'],
        'status': provider.status,
        'isReceivingAssignments': provider.isReceivingAssignments,
        'location': {
          'latitude': provider.locationService.latitude,
          'longitude': provider.locationService.longitude,
          'h3Index': provider.locationService.h3Index,
        },
      },
      'timestamp': DateTime.now().toUtc().toIso8601String(),
    };
  }

static void sendAmbulanceData({
  required AmbulanceDataProvider provider,
  required SocketService socketService
}){

  if(!provider.isReceivingAssignments || provider.status != 'AVAILABLE'){
    print('🟡 [TrakingService] ambulancia no disponible, no se envía');
    return;
  }

  final payload = buildAmbulancePayload(provider: provider);

  if (payload == null) {
      print('🟡 [TrakingService] payload null, no se envía');
      return;
    }

  if (!socketService.socket.connected) {
      print('🔴 [TrakingService] socket no conectado, no se envía');
      return;
    }
  
  print('📤 [TrakingService] emitiendo ambulance:data.update → $payload');
    socketService.socket.emit('ambulance:data.update', payload);
}

static void startTimer({
    required Duration interval,
    required double distance,
    required AmbulanceDataProvider provider,
    required SocketService socketService,
  }){

    _interval = interval;
    _distance = distance;

    stopTimer();
    print('🟢 [TrakingService] iniciando tracking: timer=$_interval, distance=${_distance}m');

    sendAmbulanceData(provider: provider, socketService: socketService);

    _timer = Timer.periodic(_interval, (_) {
      sendAmbulanceData(provider: provider, socketService: socketService);
    });

    _positionSubscription = TrakingService.startLocationStream(
        distance: _distance,
        provider: provider,
        onPosition: (position){
        print('📡 [TrakingService] movimiento detectado (distanceFilter=${_distance}m) → enviando');
        sendAmbulanceData(provider: provider, socketService: socketService);
    });

  }

static void stopTimer(){
  _timer?.cancel();
  _timer = null;
  _positionSubscription?.cancel();
  _positionSubscription = null;
    print('🟡 [TrakingService] timer detenido');
}


static StreamSubscription<Position> startLocationStream({
  required double distance,
  required void Function(Position position) onPosition,
  required AmbulanceDataProvider provider,
}){
  final subscription = Geolocator.getPositionStream(
    locationSettings: LocationSettings(
      accuracy: LocationAccuracy.high,
      distanceFilter: distance.toInt(),
    ),
  ).listen((position) async {
    await provider.locationService.updateFromPosition(position);
    onPosition(position);
  });
    return subscription;
}

}
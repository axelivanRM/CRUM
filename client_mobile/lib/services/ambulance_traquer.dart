import 'dart:async';
import 'package:provider/provider.dart';
import 'sockets/socket_service.dart';
import '../providers/ambulance_provider.dart';

class TrackerAmbulance{

Timer? _timer;
 final SocketService _socketService = SocketService();

 void start(AmbulanceProvider provider, int ambulanceId){

    _socketService.connect(ambulanceId: ambulanceId, provider: provider);

    _timer = Timer.periodic(const Duration(seconds:10), (timer){
      if(provider.isReceivingAssignments){
        final payload = provider.ambulancePayload(0.0, 0.0);
        _socketService.socket.emit("ambulance:data.update", payload);
        print('📤 Ubicación enviada cada 10s');
        print('ambulance:${payload}');
      }
    });
 }

   void detener() {
    _timer?.cancel();
    _socketService.disconnect();
  }
}
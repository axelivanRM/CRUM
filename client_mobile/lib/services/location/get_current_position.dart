
import 'package:geolocator/geolocator.dart';

class LocationService {

  double? _latitude;
  double? _longitude;
  double? _accuracy;
  DateTime? _lastUpdate;

  double? get latitude => _latitude;
  double? get longitude => _longitude;
  double? get accuracy => _accuracy;
  DateTime? get lastUpdate => _lastUpdate;

  bool get hasLocation => _latitude != null && _longitude != null;

  Future<bool> getCurrentPosition() async{

    try{
      print('🟢 [LocationService] getCurrentPosition...');
      final position = await Geolocator.getCurrentPosition(
        locationSettings: const LocationSettings(
           accuracy: LocationAccuracy.high,
           timeLimit: Duration(seconds: 20),
        ),
      );

     _latitude = position.latitude;
      _longitude = position.longitude;
      _accuracy = position.accuracy;
      _lastUpdate = DateTime.now();

      print(
      '🟢 [LocationService] posición actualizada: lat=$_latitude, lng=$_longitude, acc=$_accuracy');
    return true;  

    }catch(e, st){
      print('🔴 [LocationService] ERROR: $e');
      print(st);
      return false;
    }

  }
}
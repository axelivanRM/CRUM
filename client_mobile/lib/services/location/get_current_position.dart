import 'package:h3_flutter/h3_flutter.dart';
import 'package:geolocator/geolocator.dart';

class LocationService {

  double? _latitude;
  double? _longitude;
  double? _accuracy;
  DateTime? _lastUpdate;
  String? _h3Index;

  double? get latitude => _latitude;
  double? get longitude => _longitude;
  double? get accuracy => _accuracy;
  DateTime? get lastUpdate => _lastUpdate;
  String? get h3Index => _h3Index;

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

        try {
              final h3 = await const H3Factory().load();
              final cell = h3.geoToCell(
              GeoCoord(lat: position.latitude, lon: position.longitude),
              9,
              );
              _h3Index = cell.toRadixString(16); // Convertir BigInt a string hexadecimal
            } catch (e) {
                print('🔴 [LocationService] Error calculando H3: $e');
               _h3Index = null;
              }
      print('🟢 [LocationService] posición: lat=$_latitude, lng=$_longitude, acc=$_accuracy, h3=$_h3Index');
      return true;
    }catch(e, st){
      print('🔴 [LocationService] ERROR: $e');
      print(st);
      return false;
    }
  }

  Future<void> updateFromPosition(Position position) async {
    _latitude = position.latitude;
    _longitude = position.longitude;
    _accuracy = position.accuracy;
    _lastUpdate = DateTime.now();

    try {
      final h3 = await const H3Factory().load();
      final cell = h3.geoToCell(
      GeoCoord(lat: position.latitude, lon: position.longitude),
              9,
      );
      _h3Index = cell.toRadixString(16); // Convertir BigInt a string hexadecimal
      } catch (e) {
      print('🔴 [LocationService] Error calculando H3: $e');
      _h3Index = null;
      }
  }
}
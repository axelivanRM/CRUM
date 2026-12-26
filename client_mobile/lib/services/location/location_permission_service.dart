import 'package:material_ui/material_ui.dart';
import 'package:geolocator/geolocator.dart';

class LocationPermissionService {

  static Future<bool> ensureLocationPermission(BuildContext context) async {
  print('🟢 [LocationService] checkPermission...');
  LocationPermission permission = await Geolocator.checkPermission();
  print('🟢 [LocationService] permission inicial=$permission');

  if (permission == LocationPermission.denied) {
    print('🟢 [LocationService] requestPermission...');
    permission = await Geolocator.requestPermission();
    print('🟢 [LocationService] permission tras request=$permission');
  }

  if (permission == LocationPermission.denied ||
      permission == LocationPermission.deniedForever) {
    print('🟢 [LocationService] → false por permiso denegado');
    return false;
  }

  print('🟢 [LocationService] isLocationServiceEnabled...');
  final serviceEnabled = await Geolocator.isLocationServiceEnabled();
  print('🟢 [LocationService] serviceEnabled=$serviceEnabled');
  if (!serviceEnabled) {
    print('🟢 [LocationService] → false por GPS apagado');
    return false;
  }

  print('🟢 [LocationService] → true (todo ok)');
  return true;
}
}
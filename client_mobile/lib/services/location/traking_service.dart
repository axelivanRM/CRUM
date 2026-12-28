import 'package:crum_mobile/providers/ambulance/data_provider.dart';

class TrakingService {

  Map<String, dynamic>? buildAmbulancePayload({
  required AmbulanceDataProvider provider,
  required dynamic user, // o User, si importas el modelo
}) {
  if (!provider.hasLocationPermission) return null;
  if (!provider.locationService.hasLocation) return null;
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


}
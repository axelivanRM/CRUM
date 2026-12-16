import '../models/ambulance.dart';
import 'api_service.dart';

class AmbulanceService {
  Future<Ambulance> getAmbulanceData() async {
    final response = await apiClient.request('GET', '/ambulance/data');

    if (response is! Map ||
        response['success'] != true ||
        response['data'] is! Map) {
      throw Exception(
        response is Map
            ? response['message'] ?? 'No se pudieron obtener los datos.'
            : 'Respuesta inválida del servidor.',
      );
    }

    return Ambulance.fromJson(Map<String, dynamic>.from(response['data']));
  }
}

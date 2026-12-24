import 'package:crum_mobile/models/ambulance_data.dart';
import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/services/api/client.dart';

class Api {
  Future<AmbulanceData> getAmbulanceData() async {
    final response = await client.request('GET', '/ambulance/data');

    if (response is! Map ||
        response['success'] != true ||
        response['data'] is! Map) {
      throw Exception(
        response is Map
            ? response['message'] ?? 'No se pudieron obtener los datos.'
            : 'Respuesta inválida del servidor.',
      );
    }
    
    return AmbulanceData(
      activeAssignment: Assignment.fromJson(
        response['data']['activeAssignment'],
      ),
    );
  }
}

final api = Api();

import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/ambulance_model.dart';

class ApiService {
  // Usa la misma IP que en el Socket
  final String Url = 'http://192.168.0.30:3000'; 

  Future<AmbulanceModel?> getAmbulanceData(int ambulanceId) async {
    try {
      // ⚠️ CAMBIA ESTA RUTA POR LA REAL DE TU BACKEND
      // Ejemplo: /api/ambulances/$ambulanceId o /ambulances/$ambulanceId
      final url = Uri.parse('$Url/ambulance/$ambulanceId'); 
      
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          // Si tu backend pide un token, lo pondrías aquí: 'Authorization': 'Bearer TU_TOKEN'
        },
      );

      if (response.statusCode == 200) {
        // Si el servidor responde OK (200), decodificamos el JSON
        final jsonData = jsonDecode(response.body);
        return AmbulanceModel.fromJson(jsonData);
      } else {
        print('❌ Error del servidor: ${response.statusCode}');
        return null;
      }
    } catch (e) {
      print('❌ Error de conexión en API: $e');
      return null;
    }
  }
}
import 'dart:convert';
import 'dart:io';

// Config
import 'package:crum_mobile/config/config.dart';

// Services
import 'package:crum_mobile/services/auth/session.dart';

// Models
import 'package:crum_mobile/models/api_response.dart';

class Client {
  final HttpClient _client = HttpClient();

  Future<ApiResponse> request(
    String method,
    String path, {
    Map<String, dynamic>? body,
    bool authenticated = true,
  }) async {
    try {
      final uri = Uri.parse('${Config.apiUrl}$path');

      final request = await _client.openUrl(method, uri);

      request.headers.contentType = ContentType.json;
      request.headers.set(HttpHeaders.acceptHeader, ContentType.json.mimeType);

      // Authentication
      if (authenticated && Session.token != null) {
        request.headers.set(HttpHeaders.cookieHeader, 'token=${Session.token}');
      }

      // Request body
      if (body != null) {
        request.write(jsonEncode(body));
      }

      final response = await request.close();

      final responseBody = await response.transform(utf8.decoder).join();

      // Parse response
      if (responseBody.isEmpty) {
        return ApiResponse(
          success: false,
          message: 'El servidor no devolvió una respuesta.',
        );
      }

      dynamic decoded;

      try {
        decoded = jsonDecode(responseBody);
      } catch (_) {
        return ApiResponse(
          success: false,
          message: 'Respuesta del servidor inválida.',
        );
      }

      if (decoded is! Map<String, dynamic>) {
        return ApiResponse(
          success: false,
          message: 'Formato de respuesta inválido.',
        );
      }

      final apiResponse = ApiResponse.fromJson(decoded);

      return apiResponse;
    } on SocketException {
      return ApiResponse(
        success: false,
        message: 'No se pudo conectar con el servidor.',
      );
    } on HttpException catch (e) {
      return ApiResponse(success: false, message: e.message);
    } catch (_) {
      return ApiResponse(
        success: false,
        message: 'Ocurrió un error inesperado.',
      );
    }
  }

  void dispose() {
    _client.close();
  }
}

final client = Client();

import 'dart:convert';
import 'dart:io';

import '../config/config.dart';
import 'session_service.dart';

class ApiClient {
  final HttpClient _client = HttpClient();

  Future<dynamic> request(
    String method,
    String path, {
    Map<String, dynamic>? body,
    bool authenticated = true,
  }) async {
    final uri = Uri.parse('${Config.apiUrl}$path');

    final request = await _client.openUrl(method, uri);

    request.headers.contentType = ContentType.json;

    // Add token to the request headers if authenticated and token exists.
    if (authenticated && SessionService.token != null) {
      request.headers.set(
        HttpHeaders.cookieHeader,
        'token=${SessionService.token}',
      );
    }

    // If the request body is not null, encode it as JSON and write it to the request.
    if (body != null) {
      request.write(jsonEncode(body));
    }

    final response = await request.close();

    final responseBody = await response.transform(utf8.decoder).join();

    dynamic data;

    if (responseBody.isNotEmpty) {
      try {
        data = jsonDecode(responseBody);
      } catch (_) {
        data = responseBody;
      }
    }

    // Error handling: if the response status code indicates an error, throw an HttpException with the appropriate message.
    if (response.statusCode < 200 || response.statusCode >= 300) {
      final message = data is Map
          ? data['message'] ?? 'Error en la solicitud'
          : 'Error en la solicitud: ${response.statusCode}';

      throw HttpException(message.toString());
    }

    return data;
  }

  void dispose() {
    _client.close();
  }
}

// Instancia compartida por todos los servicios.
final apiClient = ApiClient();

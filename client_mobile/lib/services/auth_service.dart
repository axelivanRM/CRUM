import 'dart:convert';
import 'dart:io';

import '../config/config.dart';

class AuthService {
  final HttpClient _client = HttpClient();

  String? _token;

  // Getter allowing access to the token from outside the class.
  String? get token => _token;

  Future<void> login(String username, String password) async {
    final uri = Uri.parse('${Config.apiUrl}/auth/login');

    // HTTP POST request to the login endpoint.
    final request = await _client.postUrl(uri);

    request.headers.contentType = ContentType.json;

    // Send the username and password as JSON in the request body.
    request.write(jsonEncode({'username': username, 'password': password}));

    // Send the request and wait for the response.
    final response = await request.close();

    // Read the response body as a string.
    final responseBody = await response.transform(utf8.decoder).join();

    // Decode the response body from JSON to a Dart object.
    final responseJson = jsonDecode(responseBody);

    if (response.statusCode == HttpStatus.ok) {
      // Save the token from the response for future use.
      _token = responseJson['data']['session']['token'];
    } else {
      throw Exception(responseJson['message'] ?? 'Error al iniciar sesión');
    }
  }

  // Close the HttpClient when it's no longer needed to free up resources.
  void dispose() {
    _client.close();
  }
}

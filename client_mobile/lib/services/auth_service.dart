import 'package:crum_mobile/models/user.dart';

import 'api_service.dart';
import 'session_service.dart';

class AuthService {
  Future<void> login(String username, String password) async {
    final response = await apiClient.request(
      'POST',
      '/auth/login',
      body: {'username': username, 'password': password},
      authenticated: false,
    );

    if (response is! Map ||
        response['data']['user'] is! Map ||
        response['data']['session'] is! Map ||
        response['data']['session']['token'] == null ||
        response['data']['session']['expiresAt'] == null) {
      throw Exception('Respuesta del servidor no válida.');
    }

    // Save session data using SessionService
    SessionService.saveSession(
      token: response['data']['session']['token'].toString(),
      user: User.fromJson(response['data']['user']),
      expiresAt: response['data']['session']['expiresAt'].toString(),
    );
  }

  void logout() {
    SessionService.clearSession();
  }
}

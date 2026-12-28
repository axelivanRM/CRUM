import 'package:crum_mobile/models/user.dart';

import '../api/client.dart';
import 'session.dart';

class Auth {
  Future<void> login(String username, String password) async {
    final response = await client.request(
      'POST',
      '/auth/login',
      body: {'username': username, 'password': password},
      authenticated: false,
    );

    if (response.success != true || response.data == null) {
      throw Exception(response.message);
    }

    final data = response.data as Map<String, dynamic>;

    if (data['user'] is! Map ||
        data['session'] is! Map ||
        data['session']['token'] == null ||
        data['session']['expiresAt'] == null) {
      throw Exception('Respuesta del servidor no válida.');
    }

    // Save session data using SessionService
    Session.saveSession(
      token: data['session']['token'].toString(),
      user: User.fromJson(data['user']),
      expiresAt: data['session']['expiresAt'].toString(),
    );
  }

  void logout() {
    Session.clearSession();
  }
}

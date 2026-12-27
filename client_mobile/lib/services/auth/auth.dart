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

    if (response is! Map ||
        response['data']['user'] is! Map ||
        response['data']['session'] is! Map ||
        response['data']['session']['token'] == null ||
        response['data']['session']['expiresAt'] == null) {
      throw Exception('Respuesta del servidor no válida.');
    }

    // Inject details into the user object so that User.fromJson can read them
    final userJson = Map<String, dynamic>.from(response['data']['user']);
    userJson['details'] = response['data']['details'];
    print('🟢 [Auth.login] userJson=$userJson');

    // Save session data using SessionService
    Session.saveSession(
      token: response['data']['session']['token'].toString(),
      user: User.fromJson(userJson),
      expiresAt: response['data']['session']['expiresAt'].toString(),
    );
    print('🟢 [Auth.login] Sesión guardada. user.details=${Session.user?.details}');
  }

  void logout() {
    Session.clearSession();
  }
}

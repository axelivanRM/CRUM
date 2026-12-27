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

    // Save session data using SessionService
    Session.saveSession(
      token: response.data!['session']['token'].toString(),
      user: User.fromJson(response.data!['user']),
      expiresAt: response.data!['session']['expiresAt'].toString(),
    );
  }

  void logout() {
    Session.clearSession();
  }
}

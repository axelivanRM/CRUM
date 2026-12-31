import 'dart:convert';
import 'package:crum_mobile/models/user.dart';
import 'package:shared_preferences/shared_preferences.dart';

class Session {
  static String? _token;
  static User? _user;
  static DateTime? _expiresAt;

  // Getters
  static String? get token => _token;
  static User? get user => _user;
  static DateTime? get expiresAt => _expiresAt;

  // Check if the user is authenticated
  static bool get isAuthenticated {
    return _token != null &&
        _user != null &&
        _expiresAt != null &&
        DateTime.now().toUtc().isBefore(_expiresAt!);
  }

  // Save session data
  static void saveSession({
    required String token,
    required User user,
    required String expiresAt,
  }) {
    _token = token;
    _user = user;
    _expiresAt = DateTime.parse(expiresAt).toUtc();

    _persist(token: token, user: user, expiresAt: expiresAt);
  }

  // Clear the session
  static void clearSession() {
    _token = null;
    _user = null;
    _expiresAt = null;

     _clearPersisted();
  }

  //save session with shared_preference
  static Future<void> _persist({
    required String token,
    required User user,
    required String expiresAt,
  }) async {
     final prefs = await SharedPreferences.getInstance();
     await prefs.setString('token', token);
     await prefs.setString('expiresAt', expiresAt);
     await prefs.setString(
      'user',
      jsonEncode({
        'id': user.id,
        'username': user.username,
        'role': user.role,
        'details': user.details,
      }),
    );
  }

  static Future<void> _clearPersisted() async{
     final prefs = await SharedPreferences.getInstance();
     await prefs.remove('token');
     await prefs.remove('expiresAt');
     await prefs.remove('user');
  }

  static Future<void> loadSession() async{
     final prefs = await SharedPreferences.getInstance();

    final token = prefs.getString('token');
    final expiresAt = prefs.getString('expiresAt');
    final userRaw = prefs.getString('user');

    if (token == null || expiresAt == null || userRaw == null) return;

    final userJson = jsonDecode(userRaw) as Map<String, dynamic>;
    final user = User.fromJson(userJson);
    final expires = DateTime.parse(expiresAt).toUtc();

    if (DateTime.now().toUtc().isAfter(expires)) {
      await _clearPersisted();
      return;
    } 
    _token = token;
    _user = user;
    _expiresAt = expires;
  }
}

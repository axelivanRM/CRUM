class SessionService {
  static String? _token;
  static Map<String, dynamic>? _user;
  static DateTime? _expiresAt;

  // Getters
  static String? get token => _token;
  static Map<String, dynamic>? get user => _user;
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
    required Map<String, dynamic> user,
    required String expiresAt,
  }) {
    _token = token;
    _user = Map<String, dynamic>.from(user);
    _expiresAt = DateTime.parse(expiresAt).toUtc();
  }

  // Clear the session
  static void clearSession() {
    _token = null;
    _user = null;
    _expiresAt = null;
  }
}

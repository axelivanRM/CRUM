class User {
  final int id;
  final String username;
  final String role;
  final Map<String, dynamic>? details;

  User({
    required this.id,
    required this.username,
    required this.role,
    this.details,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      username: json['username'],
      role: json['role'],
      details: json['details'] is Map
          ? Map<String, dynamic>.from(json['details'])
          : null,
    );
  }
}

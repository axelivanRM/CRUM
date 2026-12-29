import 'package:crum_mobile/models/location.dart';

class Emergency {
  final int operatorId;
  final String emergencyType;
  final String status;
  final String description;
  final Location location;

  const Emergency({
    required this.operatorId,
    required this.emergencyType,
    required this.status,
    required this.description,
    required this.location,
  });

  factory Emergency.fromJson(Map<String, dynamic> json) {
    return Emergency(
      operatorId: json['operatorId'],
      emergencyType: json['emergencyType'],
      status: json['status'],
      description: json['description'],
      location: Location.fromJson(json['location']),
    );
  }
}

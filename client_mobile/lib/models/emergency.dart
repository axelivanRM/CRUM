class Emergency {
  final int operatorId;
  final String emergencyType;
  final String status;
  final String description;
  final double latitude;
  final double longitude;

  const Emergency({
    required this.operatorId,
    required this.emergencyType,
    required this.status,
    required this.description,
    required this.latitude,
    required this.longitude,
  });

  factory Emergency.fromJson(Map<String, dynamic> json) {
    final location = json['location'] as Map<String, dynamic>;

    return Emergency(
      operatorId: json['operatorId'],
      emergencyType: json['emergencyType'],
      status: json['status'],
      description: json['description'],
      latitude: double.parse(location['latitude'].toString()),
      longitude: double.parse(location['longitude'].toString()),
    );
  }
}

class AmbulanceModel{
  final int userId;
  final String licensePlate;
  final String ambulanceType;
  final String operationalBase;
  final String status;
  final bool isReceivingAssignments;
  final double latitude;
  final double longitude;
  final String h3Index;

  const AmbulanceModel({
    required this.userId,
    required this.licensePlate,
    required this.ambulanceType,
    required this.operationalBase,
    required this.status,
    required this.isReceivingAssignments,
    required this.latitude,
    required this.longitude,
    required this.h3Index,
  });
}
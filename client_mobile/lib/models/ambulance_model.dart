class AmbulanceModel{
  final int ambulanceId;
  final String licensePlate;
  final String ambulanceType;
  final String operationalBase;
  final String status;
  /*
  final bool isReceivingAssignments;
  final double latitude;
  final double longitude;
  final String h3Index;
  */
  
  const AmbulanceModel({
    required this.ambulanceId,
    required this.licensePlate,
    required this.ambulanceType,
    required this.operationalBase,
    required this.status
    /*
    required this.isReceivingAssignments,
    required this.latitude,
    required this.longitude,
    required this.h3Index,
    */
  });

  factory AmbulanceModel.fromJson(Map<String, dynamic> json){
    final data = json['data'] ?? json;

    return AmbulanceModel(
      ambulanceId: data['id'],
      licensePlate: data['licensePlate'] ?? 'Sin placa',
      ambulanceType: data['ambulanceType'] ?? 'Desconocido',
      operationalBase: data['operationalBase'] ?? 'Sin base',
      status: data['status'] ?? 'UNKNOWN'
      /*
      isReceivingAssignments: data['isReceivingAssignments'] ?? false,
      latitude: data['location']['latitude']?.toDouble() ?? 0.0,
      longitude: data['location']['longitude']?.toDouble() ?? 0.0,
      h3Index: data['location']['h3Index'] ?? '',
      */
    );
  }
}
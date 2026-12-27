import 'package:flutter/material.dart';

// Services
import 'package:crum_mobile/services/api/api.dart';
import 'package:crum_mobile/services/location/get_current_position.dart';
import 'package:crum_mobile/services/auth/session.dart';

// Models
import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/models/message.dart';
import 'package:crum_mobile/models/ambulance_data.dart';


//Location - permision
  enum LocationPermissionStatus { unknown, granted, denied }

//principal class provider
class AmbulanceDataProvider extends ChangeNotifier {
  AmbulanceData _ambulanceData = AmbulanceData();

  AmbulanceData get ambulanceData => _ambulanceData;
  
  AmbulanceDataProvider() {
    _init();
  }

  Future<void> _init() async {
    _ambulanceData = (await api.getAmbulanceData());
    _ambulanceData.isLoading = false;
    notifyListeners();
  }

  void setAssignment(Assignment assignment) {
    _ambulanceData.activeAssignment = assignment;
    notifyListeners();
  }

  void updateAssignment(Map<String, dynamic> data) {
    if (_ambulanceData.activeAssignment == null) return;

    _ambulanceData.activeAssignment = Assignment(
      id: _ambulanceData.activeAssignment!.id,
      status: data['status'] ?? _ambulanceData.activeAssignment!.status,
      assignedAt: data.containsKey('assignedAt')
          ? data['assignedAt']
          : _ambulanceData.activeAssignment!.assignedAt,
      emergency: _ambulanceData.activeAssignment!.emergency,
      messages: _ambulanceData.activeAssignment!.messages,
    );

    notifyListeners();
  }

  void addMessage(Message message) {
    if (_ambulanceData.activeAssignment == null) return;

    _ambulanceData.activeAssignment!.messages.add(message);

    notifyListeners();
  }

  void updateMessage(int messageId, String status) {
    if (_ambulanceData.activeAssignment == null) return;

    final message = _ambulanceData.activeAssignment!.messages.firstWhere(
      (message) => message.id == messageId,
    );

    message.status = status;

    notifyListeners();
  }

  void clearAssignment() {
    _ambulanceData.activeAssignment = null;
    notifyListeners();
  }

  // Location - permision

  LocationPermissionStatus _locationPermissionStatus = LocationPermissionStatus.unknown;
  LocationPermissionStatus get locationPermissionStatus => _locationPermissionStatus;
  bool get hasLocationPermission =>_locationPermissionStatus == LocationPermissionStatus.granted;
  
  void setLocationPermissionStatus(LocationPermissionStatus status){
    _locationPermissionStatus = status;
    notifyListeners();
  }

  // Location - getPosition

  final LocationService _locationService = LocationService();
  LocationService get locationService => _locationService;
  Future<void> getPosition() async{
    await _locationService.getCurrentPosition();
    notifyListeners();
  }

  //Properties -status
  String _status = 'AVAILABLE';
  String get status => _status;

  void setStatus(String value) {
  _status = value;
  notifyListeners();
  }

//Properties - isAvailable
  bool _isReceivingAssignments = true;
  bool get isReceivingAssignments => _isReceivingAssignments;

  void setReceivingAssignments(bool value) {
  _isReceivingAssignments = value;
  notifyListeners();
  }

//Properties - Ambulance

Map<String, dynamic>? buildAmbulancePayload() {
   if (!hasLocationPermission) return null;
   if (!locationService.hasLocation) return null;

  final user = Session.user;
  if (user == null) return null;

  final details = user.details;
  if (details == null) return null;

  return {
    'data': {
      'id': user.id,
      'licensePlate': details['license_plate'],
      'ambulanceType': details['ambulance_type'],
      'operationalBase': details['operational_base'],
      'status': _status,
      'isReceivingAssignments': _isReceivingAssignments,
      'location': {
        'latitude': locationService.latitude,
        'longitude': locationService.longitude,
        'h3Index': locationService.h3Index,
      },
    },
    'timestamp': DateTime.now().toUtc().toIso8601String(),
  };
}

}

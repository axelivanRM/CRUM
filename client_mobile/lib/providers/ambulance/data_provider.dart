import 'package:flutter/material.dart';

// Services
import 'package:crum_mobile/services/api/api.dart';

// Models
import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/models/message.dart';
import 'package:crum_mobile/models/ambulance_data.dart';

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
}

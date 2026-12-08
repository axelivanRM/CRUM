import 'package:flutter/material.dart';
import '../models/ambulance_model.dart';


class AmbulanceProvider extends ChangeNotifier {
  // Here we will store the ambulance data globally
  AmbulanceModel? _ambulanceData;
  
// Global variable that controls the switch
  bool _isReceivingAssignments = true;

// Getters for reading data from the screen
  AmbulanceModel? get ambulanceData => _ambulanceData;
  bool get isReceivingAssignments => _isReceivingAssignments;

  //Global variable to know if assignment was accepted
  bool _isOnRoute = false;
  bool get isOnRoute => _isOnRoute;

  //to store a emergency
  Map<String, dynamic>? _emergency;
  //Getter to access to the emergency
  Map<String, dynamic>? get emergency => _emergency;

  Map<String, dynamic> ambulancePayload(double lat, double lng) {

  return {
    'data': {
       'id': _ambulanceData?.userId, 
      'licensePlate': _ambulanceData?.licensePlate,
      'ambulanceType': _ambulanceData?.ambulanceType,
      'operationalBase': _ambulanceData?.operationalBase,
      'status': _ambulanceData?.status,
      'isReceivingAssignments': isReceivingAssignments, // Del switch
      'location': {
        'latitude': 19.5102018,
        'longitude': -99.1258884,
        'h3Index': '894995b98b7ffff'
        }
  },
  };
  }

// Method to update data after login
  void setAmbulanceData(AmbulanceModel data) {
    _ambulanceData = data;
    _isReceivingAssignments = isReceivingAssignments; // Sincronizamos el switch
    notifyListeners(); // Avisa a la UI que los datos cambiaron
  }

// Method for when the user toggles the Switch
  void toggleAvailability(bool isAvailable) {
    _isReceivingAssignments = isAvailable;
    notifyListeners(); // Avisa a la UI que el switch cambió
    // Aquí después podríamos avisarle al backend del cambio de estado
  }

  void setEmergency(Map<String, dynamic> data) {
  _emergency = data;
  notifyListeners(); 
}

//method to set ambulance response
void setResponse(bool response) {
  _isOnRoute = response;
  notifyListeners(); // Avisa a la UI
}

// Método específico para cuando se ACEPTA la emergencia
void acceptEmergency() {
  _emergency = null; // Ocultamos la tarjeta
  _isOnRoute = true; // Marcamos que está en ruta
  notifyListeners();
}

void clearEmergency() {
  _emergency = null;
  _isOnRoute = false;
  notifyListeners(); 
}

}
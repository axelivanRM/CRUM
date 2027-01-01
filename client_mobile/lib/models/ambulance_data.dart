import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/models/emergency.dart';

class AmbulanceData {
  Assignment? activeAssignment;
  Emergency? assignmentRequest;

  AmbulanceData({this.activeAssignment});
}

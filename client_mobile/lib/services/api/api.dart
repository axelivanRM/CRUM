// Services
import 'package:crum_mobile/services/api/client.dart';

// Models
import 'package:crum_mobile/models/ambulance_data.dart';
import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/models/message.dart';

class Api {
  Future<AmbulanceData> getAmbulanceData() async {
    final response = await client.request('GET', '/ambulance/data');

  if (response.success != true) {
    throw Exception(response.message);
  }

  // Si no hay asignación activa, el backend manda data: null
  if (response.data == null) {
    return AmbulanceData(activeAssignment: null);
  }

    final activeRaw = response.data!['activeAssignment'];

    return AmbulanceData(
      activeAssignment: activeRaw is Map
       ? Assignment.fromJson(Map<String, dynamic>.from(activeRaw))
       : null
    );
  }

  Future<Message> sendMessage(
    int assignmentId,
    int senderId,
    int receiverId,
    String content,
    DateTime sentAt,
  ) async {
    final response = await client.request(
      'POST',
      '/message/send',
      body: {
        'assignmentId': assignmentId,
        'senderId': senderId,
        'receiverId': receiverId,
        'content': content,
        'sentAt': sentAt.toUtc().toIso8601String(),
      },
    );

    if (response.success != true || response.data == null) {
      throw Exception(response.message);
    }

    return Message.fromJson(response.data!);
  }
}

final api = Api();

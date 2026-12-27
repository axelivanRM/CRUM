// Services
import 'package:crum_mobile/services/api/client.dart';

// Models
import 'package:crum_mobile/models/ambulance_data.dart';
import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/models/message.dart';

class Api {
  Future<AmbulanceData> getAmbulanceData() async {
    final response = await client.request('GET', '/ambulance/data');

    if (response.success != true || response.data == null) {
      throw Exception(response.message);
    }

    return AmbulanceData(
      activeAssignment: Assignment.fromJson(response.data!['activeAssignment']),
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
        'sentAt': sentAt.toIso8601String(),
      },
    );

    print('Response from sendMessage: $response');

    if (response.success != true || response.data == null) {
      throw Exception(response.message);
    }

    return Message.fromJson(response.data!);
  }
}

final api = Api();

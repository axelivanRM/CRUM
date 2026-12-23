import 'emergency.dart';
import 'message.dart';

class Assignment {
  final int id;
  final DateTime? assignedAt;
  String status;
  final Emergency emergency;
  List<Message> messages;

  Assignment({
    required this.id,
    this.assignedAt,
    required this.status,
    required this.emergency,
    required this.messages,
  });

  factory Assignment.fromJson(Map<String, dynamic> json) {
    return Assignment(
      id: json['id'],
      assignedAt: json['assignedAt'] != null
          ? DateTime.parse(json['assignedAt'])
          : null,
      status: json['status'],
      emergency: Emergency.fromJson(json['emergency']),
      messages: (json['messages'] as List)
          .map((message) => Message.fromJson(message))
          .toList(),
    );
  }
}

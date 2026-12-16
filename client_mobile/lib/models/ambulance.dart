import 'emergency.dart';
import 'message.dart';

class Ambulance {
  final int id;
  final DateTime? assignedAt;
  final String status;
  final Emergency? emergency;
  final List<Message> messages;

  const Ambulance({
    required this.id,
    this.assignedAt,
    required this.status,
    this.emergency,
    required this.messages,
  });

  factory Ambulance.fromJson(Map<String, dynamic> json) {
    return Ambulance(
      id: json['id'],
      assignedAt: json['assignedAt'] != null
          ? DateTime.parse(json['assignedAt'])
          : null,
      status: json['status'],
      emergency: json['emergency'] != null
          ? Emergency.fromJson(Map<String, dynamic>.from(json['emergency']))
          : null,
      messages: (json['messages'] as List? ?? [])
          .map(
            (message) => Message.fromJson(Map<String, dynamic>.from(message)),
          )
          .toList(),
    );
  }
}

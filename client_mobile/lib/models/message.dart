class Message {
  final int id;
  final int assignmentId;
  final int senderId;
  final int receiverId;
  final String content;
  final DateTime? sentAt;
  final DateTime? receivedAt;
  final DateTime? readAt;
  final String status;

  const Message({
    required this.id,
    required this.assignmentId,
    required this.senderId,
    required this.receiverId,
    required this.content,
    this.sentAt,
    this.receivedAt,
    this.readAt,
    required this.status,
  });

  factory Message.fromJson(Map<String, dynamic> json) {
    return Message(
      id: json['id'],
      assignmentId: json['assignmentId'],
      senderId: json['senderId'],
      receiverId: json['receiverId'],
      content: json['content'],
      receivedAt: json['receivedAt'] != null
          ? DateTime.parse(json['receivedAt'])
          : null,
      readAt: json['readAt'] != null ? DateTime.parse(json['readAt']) : null,
      status: json['status'],
    );
  }
}

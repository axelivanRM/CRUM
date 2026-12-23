import 'package:material_ui/material_ui.dart';

import '../../../../models/message.dart';

class MessageBubble extends StatelessWidget {
  final Message message;
  final bool isFromRecipient;

  const MessageBubble({super.key, required this.isFromRecipient, required this.message});

  @override
  Widget build(BuildContext context) {
    final sentAt = message.sentAt;
    final time = sentAt == null
        ? ''
        : '${sentAt.hour.toString().padLeft(2, '0')}:${sentAt.minute.toString().padLeft(2, '0')}';

    final alignment = isFromRecipient
        ? CrossAxisAlignment.end
        : CrossAxisAlignment.start;

    final bubbleColor = isFromRecipient
        ? const Color(0xFFDCD3EA)
        : const Color(0xFFECEDEF);

    return Column(
      crossAxisAlignment: alignment,
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8),
          child: Text(
            '${isFromRecipient ? 'Ambulancia' : 'Operador'} · $time',
            style: const TextStyle(fontSize: 10, color: Colors.grey),
          ),
        ),
        const SizedBox(height: 4),
        Container(
          constraints: const BoxConstraints(maxWidth: 290),
          padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 10),
          decoration: BoxDecoration(
            color: bubbleColor,
            borderRadius: BorderRadius.circular(18),
          ),
          child: Text(
            message.content,
            style: const TextStyle(
              fontSize: 12,
              color: Color(0xFF303030),
              height: 1.35,
            ),
          ),
        ),
      ],
    );
  }
}

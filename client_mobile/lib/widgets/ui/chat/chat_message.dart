import 'package:flutter/widgets.dart';
import 'package:crum_mobile/models/message.dart';

class ChatMessage extends StatelessWidget {
  final Message message;
  final bool isFromSender;

  const ChatMessage({super.key, required this.message, required this.isFromSender});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Column(
        crossAxisAlignment: isFromSender
            ? CrossAxisAlignment.end
            : CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.only(left: 15, right: 15, bottom: 3),
            child: Text(
              isFromSender ? 'Ambulancia' : 'Operador',
              style: const TextStyle(color: Color(0xFF999999), fontSize: 10),
            ),
          ),

          Container(
            constraints: const BoxConstraints(maxWidth: 305),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: isFromSender ? const Color(0xFFDCD5E9) : const Color(0xFFECEDEF),
              borderRadius: BorderRadius.circular(20),
            ),
            child: Text(
              message.content,
              style: const TextStyle(
                color: Color(0xFF333333),
                fontSize: 14,
                height: 1.25,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

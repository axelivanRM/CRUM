import 'package:flutter/widgets.dart';

class ChatQuickMessages extends StatelessWidget {
  final List<String> messages;
  final ValueChanged<String> onSelected;

  const ChatQuickMessages({
    super.key,
    required this.messages,
    required this.onSelected,
  });

  @override
  Widget build(BuildContext context) {
    if (messages.isEmpty) {
      return const SizedBox.shrink();
    }

    return SizedBox(
      height: 42,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        itemCount: messages.length,
        separatorBuilder: (_, __) => const SizedBox(width: 7),
        itemBuilder: (context, index) {
          final message = messages[index];

          return GestureDetector(
            onTap: () => onSelected(message),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: const Color(0xFFDCD5E9),
                borderRadius: BorderRadius.circular(22),
              ),
              child: Text(
                message,
                style: const TextStyle(color: Color(0xFF333333), fontSize: 13),
              ),
            ),
          );
        },
      ),
    );
  }
}

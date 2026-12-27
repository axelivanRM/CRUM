import 'package:crum_mobile/theme/app_theme.dart';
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

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          for (int index = 0; index < messages.length; index++) ...[
            if (index > 0) SizedBox(width: AppTheme.paddingSm.horizontal / 2),

            GestureDetector(
              onTap: () => onSelected(messages[index]),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 16,
                  vertical: 8,
                ),
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: AppTheme.secondary,
                  borderRadius: BorderRadius.all(AppTheme.radiusSm),
                ),
                child: Text(messages[index], style: AppTheme.base),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

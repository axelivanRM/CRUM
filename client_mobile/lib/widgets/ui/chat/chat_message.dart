import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';
import 'package:crum_mobile/models/message.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

class ChatMessage extends StatelessWidget {
  final Message message;
  final bool isSentByMe;
  final bool isFirstInSequence;

  const ChatMessage({
    super.key,
    required this.message,
    required this.isSentByMe,
    this.isFirstInSequence = false,
  });

  bool isMultiline(double maxWidth, TextStyle style) {
    final painter = TextPainter(
      text: TextSpan(text: message.content, style: style),
      textDirection: TextDirection.ltr,
    )..layout(maxWidth: maxWidth);

    return painter.didExceedMaxLines || painter.computeLineMetrics().length > 1;
  }

  FaIconData get statusIcon {
    switch (message.status) {
      case 'SENT':
        return FontAwesomeIcons.circleCheck;

      case 'RECEIVED':
      case 'READ':
        return FontAwesomeIcons.solidCircleCheck;

      case 'FAILED':
        return FontAwesomeIcons.circleXmark;

      default:
        return FontAwesomeIcons.hourglassHalf;
    }
  }

  Color get statusColor {
    switch (message.status) {
      case 'READ':
        return AppTheme.primary;

      case 'FAILED':
        return AppTheme.error;

      default:
        return AppTheme.disabled;
    }
  }

  String get sentTime {
    final time = message.sentAt;

    return '${time?.hour.toString().padLeft(1, '0')}:'
        '${time?.minute.toString().padLeft(2, '0')}';
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: isSentByMe
          ? CrossAxisAlignment.end
          : CrossAxisAlignment.start,
      children: [
        Padding(
          padding: AppTheme.paddingSm.copyWith(
            top: 0,
            bottom: AppTheme.paddingSm.top / 2,
          ),
          child: isFirstInSequence
              ? Text(
                  '${isSentByMe ? 'Ambulancia' : 'Operador'} ${message.senderId}',
                  style: AppTheme.small,
                )
              : const SizedBox.shrink(),
        ),

        LayoutBuilder(
          builder: (context, constraints) {
            final multiline = isMultiline(
              constraints.maxWidth - AppTheme.paddingText.horizontal * 1.25,
              AppTheme.base,
            );

            final metadata = Padding(
              padding: EdgeInsets.symmetric(
                horizontal: AppTheme.paddingText.right,
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    sentTime,
                    style: AppTheme.small.copyWith(color: AppTheme.disabled),
                  ),
                  if (isSentByMe) ...[
                    Padding(
                      padding: EdgeInsets.only(
                        left: AppTheme.paddingText.left / 2,
                      ),
                      child: FaIcon(
                        statusIcon,
                        size: AppTheme.base.fontSize,
                        color: statusColor,
                      ),
                    ),
                  ],
                ],
              ),
            );

            return Container(
              constraints: BoxConstraints(maxWidth: constraints.maxWidth * 0.8),
              padding: AppTheme.paddingText.copyWith(right: 0) * 1.25,
              decoration: BoxDecoration(
                color: isSentByMe ? AppTheme.secondary : AppTheme.tertiary,
                borderRadius: BorderRadius.all(AppTheme.radiusSm),
              ),
              child: multiline
                  ? Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Padding(
                          padding: EdgeInsets.only(
                            right: AppTheme.paddingText.right,
                          ),
                          child: Text(message.content, style: AppTheme.base),
                        ),
                        metadata,
                      ],
                    )
                  : Row(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Flexible(
                          child: Text(message.content, style: AppTheme.base),
                        ),
                        metadata,
                      ],
                    ),
            );
          },
        ),
      ],
    );
  }
}

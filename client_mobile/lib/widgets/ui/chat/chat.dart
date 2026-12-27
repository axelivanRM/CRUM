import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:crum_mobile/models/message.dart';

import 'chat_message.dart';
import 'chat_quick_messages.dart';
import 'chat_input.dart';

class FastMessages {
  final String status;
  final List<String> messages;

  const FastMessages({required this.status, required this.messages});
}

class Chat extends StatefulWidget {
  final int senderId;
  final List<Message> messages;

  final List<FastMessages> fastMessages;
  final String? context;

  final int unreadCount;

  final Future<void> Function(String content) onSendMessage;
  final VoidCallback? onDictate;

  final VoidCallback? onExpanded;
  final VoidCallback? onCollapsed;

  final bool expanded;

  const Chat({
    super.key,
    required this.senderId,
    required this.messages,
    required this.onSendMessage,
    this.fastMessages = const [],
    this.context,
    this.unreadCount = 0,
    this.onDictate,
    this.onExpanded,
    this.onCollapsed,
    this.expanded = false,
  });

  @override
  State<Chat> createState() => ChatState();
}

class ChatState extends State<Chat> {
  bool isExpanded = false;
  bool isLoading = false;
  bool? isError = false;

  String content = '';

  final TextEditingController controller = TextEditingController();
  final ScrollController scrollController = ScrollController();

  final GlobalKey<ChatInputState> chatInputKey = GlobalKey<ChatInputState>();

  Message? get lastMessage {
    if (widget.messages.isEmpty) return null;
    return widget.messages.last;
  }

  List<String> get availableFastMessages {
    if (widget.context == null) return [];

    return widget.fastMessages
        .where((item) => item.status == widget.context)
        .expand((item) => item.messages)
        .toList();
  }

  @override
  void initState() {
    super.initState();
    isExpanded = widget.expanded;
  }

  @override
  void didUpdateWidget(covariant Chat oldWidget) {
    super.didUpdateWidget(oldWidget);

    if (oldWidget.expanded != widget.expanded) {
      isExpanded = widget.expanded;
    }
  }

  @override
  void dispose() {
    controller.dispose();
    scrollController.dispose();
    super.dispose();
  }

  void updateExpanded(bool value) {
    if (isExpanded == value) return;

    setState(() {
      isExpanded = value;
    });

    if (value) {
      widget.onExpanded?.call();
    } else {
      widget.onCollapsed?.call();
    }
  }

  void toggleExpanded() {
    updateExpanded(!isExpanded);
  }

  void writeHandler() {
    toggleExpanded();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;

      chatInputKey.currentState?.focusInput();
    });
  }

  void dictateHandler() {
    toggleExpanded();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      chatInputKey.currentState?.startDictation();
    });
  }

  void setContent(String value) {
    setState(() {
      content = value;
      controller.text = value;
      controller.selection = TextSelection.collapsed(offset: value.length);
    });
  }

  Future<void> sendMessage([String? value]) async {
    final message = (value ?? content).trim();

    if (message.isEmpty || isLoading) return;

    setState(() {
      isLoading = true;
      isError = null;
    });

    try {
      await widget.onSendMessage(message);

      if (!mounted) return;

      setState(() {
        content = '';
        controller.clear();
        isError = false;
      });
    } catch (e) {
      if (!mounted) return;

      setState(() {
        isError = true;
      });
    } finally {
      if (mounted) {
        setState(() {
          isLoading = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeInOutQuad,
      child: Column(
        children: [
          _buildHeader(),
          Container(padding: AppTheme.paddingSm / 2),
          Expanded(
            child: AnimatedSwitcher(
              duration: const Duration(milliseconds: 150),
              child: isExpanded ? _buildExpanded() : _buildCollapsed(),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHeader() {
    return GestureDetector(
      onTap: toggleExpanded,
      behavior: HitTestBehavior.opaque,
      child: IntrinsicHeight(
        child: Row(
          children: [
            Container(
              padding: EdgeInsets.symmetric(
                horizontal: AppTheme.paddingSm.left,
              ),
              child: Row(
                children: [
                  FaIcon(
                    isExpanded
                        ? FontAwesomeIcons.chevronDown
                        : FontAwesomeIcons.chevronRight,
                    size: AppTheme.subtitle.fontSize,
                    color: AppTheme.cardForeground,
                  ),
                  SizedBox(width: AppTheme.paddingSm.left),
                  const Text('Mensajes', style: AppTheme.title),
                ],
              ),
            ),

            const Spacer(),

            if (!isExpanded && widget.unreadCount > 0)
              Container(
                padding: AppTheme.paddingText,
                decoration: BoxDecoration(
                  color: AppTheme.alert,
                  borderRadius: BorderRadius.all(AppTheme.radiusSm),
                ),
                child: Row(
                  children: [
                    FaIcon(
                      FontAwesomeIcons.solidMessage,
                      color: AppTheme.alertForeground,
                      size: AppTheme.base.fontSize,
                    ),
                    const SizedBox(width: 9),
                    Text(
                      '${widget.unreadCount} ${widget.unreadCount > 1 ? 'mensajes nuevos' : 'mensaje nuevo'}',
                      style: AppTheme.base.copyWith(
                        color: AppTheme.alertForeground,
                      ),
                    ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildCollapsed() {
    return Column(
      children: [
        Expanded(
          child: GestureDetector(
            onTap: toggleExpanded,
            behavior: HitTestBehavior.opaque,
            child: Align(
              alignment: Alignment.centerLeft,
              child: Container(
                height:
                    AppTheme.base.fontSize! * 1.5 * 2 +
                    AppTheme.paddingText.vertical,
                width: double.infinity,
                padding: AppTheme.paddingText,
                decoration: BoxDecoration(
                  color: AppTheme.tertiary,
                  borderRadius: BorderRadius.all(AppTheme.radiusSm),
                ),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    lastMessage?.content ?? 'No hay mensajes disponibles',
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: AppTheme.base,
                  ),
                ),
              ),
            ),
          ),
        ),

        Container(padding: AppTheme.paddingSm / 2),

        IntrinsicHeight(
          child: Row(
            children: [
              Expanded(
                child: _collapsedButton(
                  label: 'Enterado',
                  onTap: () => sendMessage('Enterado'),
                ),
              ),

              Container(padding: AppTheme.paddingSm / 2),

              Expanded(
                child: _collapsedButton(
                  label: 'Escribir',
                  icon: FontAwesomeIcons.keyboard,
                  onTap: writeHandler,
                ),
              ),

              Container(padding: AppTheme.paddingSm / 2),

              Expanded(
                child: _collapsedButton(
                  label: 'Dictar',
                  icon: FontAwesomeIcons.microphone,
                  onTap: dictateHandler,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _collapsedButton({
    required String label,
    required VoidCallback onTap,
    FaIconData? icon,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: AppTheme.paddingSm,
        decoration: BoxDecoration(
          color: AppTheme.secondary,
          borderRadius: BorderRadius.all(AppTheme.radiusSm),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            if (icon != null) ...[
              FaIcon(icon, size: 17, color: const Color(0xFF333333)),
              const SizedBox(width: 8),
            ],
            Text(
              label,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 13, color: Color(0xFF333333)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildExpanded() {
    return Column(
      key: const ValueKey('expanded'),
      children: [
        Expanded(
          child: Container(
            clipBehavior: Clip.hardEdge,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.all(AppTheme.radiusSm),
            ),
            child: Stack(
              children: [
                // Messages List
                Positioned.fill(
                  child: ListView(
                    reverse: true,
                    controller: scrollController,
                    children: [
                      Container(padding: AppTheme.paddingSm / 2),

                      ...widget.messages.reversed.toList().asMap().entries.map((
                        entry,
                      ) {
                        final index = entry.key;
                        final message = entry.value;
                        final reversedMessages = widget.messages.reversed
                            .toList();

                        final isFirstInSequence =
                            index == reversedMessages.length - 1 ||
                            message.senderId !=
                                reversedMessages[index + 1].senderId;

                        return ChatMessage(
                          message: message,
                          isSentByMe: message.senderId == widget.senderId,
                          isFirstInSequence: isFirstInSequence,
                        );
                      }),

                      Container(padding: AppTheme.paddingSm / 2),
                    ],
                  ),
                ),
                // Top Shadow
                Positioned(
                  top: 0,
                  left: 0,
                  right: 0,
                  child: IgnorePointer(
                    child: Container(
                      height: AppTheme.paddingMd.top,
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [Color(0x15000000), Color(0x00000000)],
                        ),
                      ),
                    ),
                  ),
                ),

                // Bottom Shadow
                Positioned(
                  bottom: 0,
                  left: 0,
                  right: 0,
                  child: IgnorePointer(
                    child: Container(
                      height: AppTheme.paddingMd.bottom,
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.bottomCenter,
                          end: Alignment.topCenter,
                          colors: [Color(0x15000000), Color(0x00000000)],
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),

        Container(padding: AppTheme.paddingSm / 2),

        ChatQuickMessages(
          messages: availableFastMessages,
          onSelected: setContent,
        ),

        Container(padding: AppTheme.paddingSm / 2),

        ChatInput(
          key: chatInputKey,
          controller: controller,
          isLoading: isLoading,
          onChanged: (value) {
            setState(() {
              content = value;
            });
          },
          onSend: () => sendMessage(),
          onDictate: widget.onDictate,
        ),
      ],
    );
  }
}

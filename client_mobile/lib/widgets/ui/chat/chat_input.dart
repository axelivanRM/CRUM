import 'package:crum_mobile/theme/app_theme.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:material_ui/material_ui.dart';
import 'package:speech_to_text/speech_to_text.dart' as stt;

class ChatInput extends StatefulWidget {
  final TextEditingController controller;
  final bool isLoading;

  final ValueChanged<String> onChanged;
  final VoidCallback onSend;
  final VoidCallback? onDictate;

  const ChatInput({
    super.key,
    required this.controller,
    required this.isLoading,
    required this.onChanged,
    required this.onSend,
    this.onDictate,
  });

  @override
  State<ChatInput> createState() => ChatInputState();
}

class ChatInputState extends State<ChatInput> {
  final FocusNode focusNode = FocusNode();
  final stt.SpeechToText _speech = stt.SpeechToText();

  bool _isListening = false;
  bool _isAvailable = false;
  bool _isInitializing = true;

  String _initialText = '';

  void focusInput() {
    focusNode.requestFocus();
  }

  Future<void> startDictation() async {
    while (_isInitializing) {
      await Future.delayed(const Duration(milliseconds: 100));

      if (!mounted) return;
    }

    if (!_isAvailable || _isListening) {
      debugPrint('Dictado no disponible: $_isAvailable');
      return;
    }

    await _toggleDictation();
  }

  @override
  void initState() {
    super.initState();
    _initializeSpeech();
  }

  Future<void> _initializeSpeech() async {
    _isAvailable = await _speech.initialize(
      onStatus: (status) {
        if (status == 'notListening' || status == 'done') {
          if (mounted) {
            setState(() => _isListening = false);
          }
        }
      },
      onError: (error) {
        if (mounted) {
          setState(() => _isListening = false);
        }
      },
    );

    if (mounted) {
      setState(() {
        _isInitializing = false;
      });
    }
  }

  Future<void> _toggleDictation() async {
    if (!_isAvailable) return;

    if (_isListening) {
      await _speech.stop();
      if (mounted) setState(() => _isListening = false);
      return;
    }

    _initialText = widget.controller.text;

    widget.onDictate?.call();

    await _speech.listen(
      listenOptions: stt.SpeechListenOptions(localeId: 'es_MX'),
      onResult: (result) {
        final recognizedText = result.recognizedWords;

        widget.controller.value = TextEditingValue(
          text: _initialText.isEmpty
              ? recognizedText
              : '$_initialText $recognizedText',
          selection: TextSelection.collapsed(
            offset:
                (_initialText.isEmpty
                        ? recognizedText
                        : '$_initialText $recognizedText')
                    .length,
          ),
        );

        widget.onChanged(widget.controller.text);
      },
    );

    if (mounted) setState(() => _isListening = true);
  }

  @override
  void dispose() {
    focusNode.dispose();
    _speech.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return IntrinsicHeight(
      child: Row(
        children: [
          Expanded(
            child: Container(
              height: double.infinity,
              padding: AppTheme.paddingSm,
              decoration: BoxDecoration(
                border: Border.all(color: AppTheme.disabled),
                borderRadius: BorderRadius.all(AppTheme.radiusSm),
              ),
              child: Padding(
                padding: AppTheme.paddingText.copyWith(top: 0, bottom: 0),
                child: Row(
                  children: [
                    Expanded(
                      child: TextField(
                        focusNode: focusNode,
                        controller: widget.controller,
                        onChanged: widget.onChanged,
                        style: AppTheme.base,
                        decoration: InputDecoration(
                          hintText: 'Escribe un mensaje...',
                          hintStyle: AppTheme.base.copyWith(
                            color: AppTheme.disabled,
                          ),
                          border: InputBorder.none,
                          isCollapsed: true,
                        ),
                      ),
                    ),

                    Container(padding: AppTheme.paddingSm / 2),

                    GestureDetector(
                      onTap: _isAvailable ? _toggleDictation : null,
                      child: FaIcon(
                        _isListening
                            ? FontAwesomeIcons.stop
                            : FontAwesomeIcons.microphone,
                        color: _isListening
                            ? AppTheme.primary
                            : AppTheme.disabled,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),

          Container(padding: AppTheme.paddingSm / 2),

          GestureDetector(
            onTap: widget.isLoading ? null : widget.onSend,
            child: Container(
              width: 40,
              height: 40,
              decoration: const BoxDecoration(
                color: AppTheme.primary,
                shape: BoxShape.circle,
              ),
              child: Center(
                child: widget.isLoading
                    ? const SizedBox(
                        width: 18,
                        height: 18,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          color: AppTheme.primaryForeground,
                        ),
                      )
                    : const Padding(
                        padding: EdgeInsets.only(top: 2.1, right: 2.7),
                        child: FaIcon(
                          FontAwesomeIcons.solidPaperPlane,
                          color: AppTheme.primaryForeground,
                          size: 19,
                        ),
                      ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

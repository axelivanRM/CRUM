import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:material_ui/material_ui.dart';

class ChatInput extends StatelessWidget {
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
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: Container(
            height: 43,
            padding: const EdgeInsets.symmetric(horizontal: 13),
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFFE4E4E4)),
              borderRadius: BorderRadius.circular(25),
            ),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: controller,
                    onChanged: onChanged,
                    style: const TextStyle(
                      fontSize: 13,
                      color: Color(0xFF333333),
                    ),
                    decoration: const InputDecoration(
                      hintText: 'Escribe un mensaje...',
                      hintStyle: TextStyle(
                        color: Color(0xFF999999),
                        fontSize: 13,
                      ),
                      border: InputBorder.none,
                      isCollapsed: true,
                    ),
                  ),
                ),

                GestureDetector(
                  onTap: onDictate,
                  child: const FaIcon(
                    FontAwesomeIcons.microphone,
                    color: Color(0xFF999999),
                    size: 17,
                  ),
                ),
              ],
            ),
          ),
        ),

        const SizedBox(width: 9),

        GestureDetector(
          onTap: isLoading ? null : onSend,
          child: Container(
            width: 43,
            height: 43,
            decoration: const BoxDecoration(
              color: Color(0xFF6650A4),
              shape: BoxShape.circle,
            ),
            child: Center(
              child: isLoading
                  ? const SizedBox(
                      width: 18,
                      height: 18,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: Color(0xFFFFFFFF),
                      ),
                    )
                  : const FaIcon(
                      FontAwesomeIcons.paperPlane,
                      color: Color(0xFFFFFFFF),
                      size: 19,
                    ),
            ),
          ),
        ),
      ],
    );
  }
}

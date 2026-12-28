import 'package:material_ui/material_ui.dart';
import '../widgets/sections/chat_panel/message_container.dart';
import '../widgets/sections/chat_panel/message_input_bar.dart';

class ChatPanel extends StatefulWidget { // <-- Volvemos a Stateful para el controlador
  final List<Map<String, dynamic>> messages;
  final Function(String) onSend;

  const ChatPanel({
    super.key,
    required this.messages,
    required this.onSend,
  });

  @override
  State<ChatPanel> createState() => _ChatPanelState();
}

class _ChatPanelState extends State<ChatPanel> {
  // El controlador vive aquí porque es parte de la UI del input
  final TextEditingController _textController = TextEditingController();

  @override
  void dispose() {
    _textController.dispose(); // Buena práctica: liberar memoria
    super.dispose();
  }

  void _send() {
    final text = _textController.text.trim();
    if (text.isEmpty) return;
    
    // Llamamos a la función que nos pasó el padre
    widget.onSend(text);
    _textController.clear();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // 1. El área de mensajes
        SizedBox(
          height: 250,
          child: widget.messages.isEmpty
              ? const Center(child: Text('Envía un mensaje para empezar'))
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: widget.messages.length,
                  itemBuilder: (context, index) {
                    final msg = widget.messages[index];
                    final role = msg['senderRole'] == 'AMBULANCE';
                    
                    return Align(
                      alignment: role ? Alignment.centerRight : Alignment.centerLeft,
                      child: MessageContainer(
                        text: msg['message'] ?? '',
                        color: role ? const Color(0xFFE8DEF8) : Colors.white,
                      ),
                    );
                  },
                ),
        ),
        
        // 2. La barra de escribir
        Padding(
          padding: const EdgeInsets.all(16.0),
          child: MessageInputBar(
            controller: _textController,
            onSend: _send,
          ),
        ),
      ],
    );
  }
}
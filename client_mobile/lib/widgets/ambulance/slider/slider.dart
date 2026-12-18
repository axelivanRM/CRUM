import 'package:material_ui/material_ui.dart';

import '../../../models/message.dart';
import 'ambulance_status.dart';
import './chat/message.dart';
import './chat/quick_replies.dart';
import './chat/message_composer.dart';
import 'action_button.dart';
import '../../../services/session_service.dart';

class AmbulancePanel extends StatelessWidget {
  final ScrollController scrollController;
  final String status;
  final List<Message> messages;
  final String actionLabel;
  final ValueChanged<String> onSendMessage;
  final VoidCallback onActionPressed;

  const AmbulancePanel({
    super.key,
    required this.scrollController,
    required this.status,
    required this.messages,
    required this.actionLabel,
    required this.onSendMessage,
    required this.onActionPressed,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFCFCFC),
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
        boxShadow: [
          BoxShadow(
            color: Colors.black12,
            blurRadius: 12,
            offset: Offset(0, -3),
          ),
        ],
      ),
      child: SafeArea(
        top: false,
        child: Column(
          children: [
            // Indicador para arrastrar el panel.
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 10),
              child: Container(
                width: 38,
                height: 4,
                decoration: BoxDecoration(
                  color: Colors.black26,
                  borderRadius: BorderRadius.circular(10),
                ),
              ),
            ),

            // Estado de la ambulancia.
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: AmbulanceStatus(status: status),
            ),

            const SizedBox(height: 16),

            // Encabezado del chat.
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 18),
              child: Row(
                children: [
                  const Icon(Icons.keyboard_arrow_down, size: 22),
                  const SizedBox(width: 5),
                  const Text(
                    'Mensajes',
                    style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
                  ),
                  const Spacer(),
                  if (messages.isNotEmpty)
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 9,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: const Color(0xFFD94B55),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        '${messages.length} mensajes',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 10,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                ],
              ),
            ),

            const SizedBox(height: 8),

            // Lista de mensajes.
            Expanded(
              child: ListView.separated(
                controller: scrollController,
                padding: const EdgeInsets.symmetric(
                  horizontal: 16,
                  vertical: 4,
                ),
                itemCount: messages.length,
                separatorBuilder: (_, __) => const SizedBox(height: 12),
                itemBuilder: (context, index) {
                  return MessageBubble(
                    isFromRecipient:
                        messages[index].senderId == SessionService.user?.id,
                    message: messages[index],
                  );
                },
              ),
            ),

            // Respuestas rápidas.
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14),
              child: QuickReplies(
                replies: const [
                  'Enterado',
                  'Paciente localizado',
                  'Valoración en curso',
                ],
                onSelected: onSendMessage,
              ),
            ),

            const SizedBox(height: 9),

            // Campo para escribir.
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14),
              child: MessageComposer(onSend: onSendMessage),
            ),

            const SizedBox(height: 10),

            // Acción principal.
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14),
              child: AmbulanceActionButton(
                label: actionLabel,
                onPressed: onActionPressed,
              ),
            ),

            const SizedBox(height: 8),
          ],
        ),
      ),
    );
  }
}

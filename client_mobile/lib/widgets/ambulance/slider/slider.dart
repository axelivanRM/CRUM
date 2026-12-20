import 'package:crum_mobile/widgets/ui/draggable_panel.dart';
import 'package:material_ui/material_ui.dart';

import '../../../models/message.dart';
import 'ambulance_status.dart';
import './chat/message.dart';
import './chat/quick_replies.dart';
import './chat/message_composer.dart';
import 'action_button.dart';
import '../../../services/session_service.dart';

class AmbulancePanel extends StatelessWidget {
  final String status;
  final List<Message> messages;
  final String actionLabel;
  final ValueChanged<String> onSendMessage;
  final VoidCallback onActionPressed;

  const AmbulancePanel({
    super.key,
    required this.status,
    required this.messages,
    required this.actionLabel,
    required this.onSendMessage,
    required this.onActionPressed,
  });

  @override
  Widget build(BuildContext context) {
    return DraggablePanel(
      snapPoints: const [0.21, 0.42, 0.97],
      initialSnapPoint: 0.42,

      onSnap: (point) {
        debugPrint('Posición: $point');
      },

      child: Text('Contenido del panel'),
    );
  }
}

import 'package:crum_mobile/services/api/api.dart';
import 'package:flutter/widgets.dart';

// Session
import 'package:crum_mobile/services/auth/session.dart';

// Providers
import 'package:provider/provider.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';

// Widgets
import 'package:crum_mobile/widgets/ui/chat/chat.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';

class ChatCard extends StatelessWidget {
  final ValueChanged<int> setPanel;
  final bool expanded;

  const ChatCard({super.key, required this.setPanel, required this.expanded});

  static const List<FastMessages> fastMessages = [
    FastMessages(
      status: 'PENDING_APPROVAL',
      messages: ['Asignación recibida', 'No podemos atender'],
    ),

    FastMessages(
      status: 'EN_ROUTE',
      messages: [
        'En camino al incidente',
        'Tenemos retraso',
        'Solicitamos información adicional',
      ],
    ),

    FastMessages(
      status: 'ON_SCENE',
      messages: [
        'Arribamos al lugar',
        'Solicitamos traslado',
        'Paciente estabilizado',
        'No requiere traslado',
      ],
    ),

    FastMessages(
      status: 'HOSPITAL_REQUEST',
      messages: [
        'Solicitamos hospital',
        'Paciente requiere atención especializada',
      ],
    ),

    FastMessages(
      status: 'ON_HOSPITAL',
      messages: [
        'Arribamos al hospital',
        'Paciente entregado',
        'Finalizamos servicio',
      ],
    ),
  ];

  @override
  Widget build(BuildContext context) {
    // ---------------- PROVIDERS ----------------
    final ambulanceDataProvider = context.watch<AmbulanceDataProvider>();
    final ambulanceData = ambulanceDataProvider.ambulanceData;
    final assignment = ambulanceData.activeAssignment;

    // ---------------- HANDLERS ----------------
    void handleExpand() {
      setPanel(2);
    }

    void handleCollapse() {
      setPanel(1);
    }

    Future<void> handleSendMessage(String content) async {
      debugPrint('Message sent: $content');

      final message = await api.sendMessage(
        assignment!.id,
        (Session.user?.id)!,
        assignment.emergency.operatorId,
        content,
        DateTime.now(),
      );

      ambulanceDataProvider.addMessage(message);
    }

    return CardContainer(
      child: Chat(
        senderId: (Session.user?.id)!,
        messages: assignment?.messages ?? [],
        unreadCount: 2,
        context: assignment?.status ?? 'N/A',
        fastMessages: fastMessages,
        onSendMessage: handleSendMessage,
        onExpanded: handleExpand,
        onCollapsed: handleCollapse,
        expanded: expanded,
      ),
    );
  }
}

import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:provider/provider.dart';
import 'package:crum_mobile/services/auth/session.dart';

import 'package:flutter/widgets.dart';
import 'package:crum_mobile/widgets/ui/chat/chat.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';

class ChatCard extends StatelessWidget {
  final ValueChanged<double> setPanel;
  final bool expanded;

  const ChatCard({
    super.key,
    required this.setPanel,
    required this.expanded,
  });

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

    // ---------------- CHAT CARD ----------------
    void handleExpand() {
      setPanel(0.97);
      debugPrint('Chat expandido, snap point: 0.97');
    }

    void handleCollapse() {
      setPanel(0.48);
      debugPrint('Chat colapsado, snap point: 0.48');
    }

    return CardContainer(
      child: Chat(
        senderId: (Session.user?.id)!,
        messages: assignment?.messages ?? [],
        unreadCount: 0,
        context: assignment?.status ?? 'N/A',
        fastMessages: fastMessages,
        onSendMessage: (content) async {
          debugPrint('Enviando mensaje: $content');
        },
        onExpanded: handleExpand,
        onCollapsed: handleCollapse,
        expanded: expanded,
      ),
    );
  }
}

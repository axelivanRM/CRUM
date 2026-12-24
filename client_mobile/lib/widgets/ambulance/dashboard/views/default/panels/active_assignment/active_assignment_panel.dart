import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/widgets/chat_card.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:material_ui/material_ui.dart';

import './widgets/status_card.dart';

class ActiveAssignmentPanel extends StatelessWidget {
  final Assignment assignment;

  const ActiveAssignmentPanel({super.key, required this.assignment});

  @override
  Widget build(BuildContext context) {
    return Panel(
      snapPoints: const [0.12, 0.48, 0.97],
      initialSnapPoint: 0.48,
      onSnap: (point) {
        debugPrint('Posición: $point');
      },

      children: [
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),
        Expanded(child: ChatCard()),
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),
      ],
    );
  }
}

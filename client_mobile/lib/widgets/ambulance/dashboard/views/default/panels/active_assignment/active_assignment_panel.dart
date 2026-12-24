import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/widgets/chat_card.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:material_ui/material_ui.dart';

import './widgets/status_card.dart';

class ActiveAssignmentPanel extends StatefulWidget {
  final Assignment assignment;

  const ActiveAssignmentPanel({super.key, required this.assignment});

  @override
  State<ActiveAssignmentPanel> createState() => _ActiveAssignmentPanelState();
}

class _ActiveAssignmentPanelState extends State<ActiveAssignmentPanel> {
  final panelKey = GlobalKey<PanelState>();
  double snapPoint = 0.48;
  bool isExpanded = false;

  void setPanelSnapPoint(double value) {
    setState(() {
      snapPoint = value;
    });
  }

  void handleSnap(double point) {
    if (point == 0.97) {
      setState(() {
        isExpanded = true;
      });
      debugPrint('Panel expandido, snap point: 0.97');
    }
    if (point == 0.48 || point == 0.12) {
      setState(() {
        isExpanded = false;
      });
      debugPrint('Panel colapsado, snap point: $point');
    }
  }

  @override
  Widget build(BuildContext context) {
    final assignment = widget.assignment;

    return Panel(
      key: panelKey,
      snapPoints: const [0.12, 0.48, 0.97],
      initialSnapPoint: 0.48,
      onSnap: handleSnap,
      children: [
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),
        Expanded(
          child: ChatCard(
            setPanel: panelKey.currentState?.animateTo ?? (_) {},
            expanded: isExpanded,
          ),
        ),
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),
      ],
    );
  }
}

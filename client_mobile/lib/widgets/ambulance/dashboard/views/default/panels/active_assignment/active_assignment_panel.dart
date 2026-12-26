import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/widgets/chat_card.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';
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

  void handleSnap(int point) {
    if (point == 2) {
      setState(() {
        isExpanded = true;
      });
    }
    if (point == 1 || point == 0) {
      setState(() {
        isExpanded = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final assignment = widget.assignment;

    return Panel(
      key: panelKey,
      initialSnap: 1,
      onSnap: handleSnap,
      expandedIndex: 1,
      expandedMinHeight: 178,
      expandedChild: ChatCard(
        setPanel: panelKey.currentState?.animateTo ?? (_) {},
        expanded: isExpanded,
      ),
      children: [
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),

        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),
      ],
    );
  }
}

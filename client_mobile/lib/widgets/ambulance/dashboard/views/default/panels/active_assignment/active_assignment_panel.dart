import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/theme/app_theme.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/widgets/chat_card.dart';
import 'package:crum_mobile/widgets/ui/buttons/dual_slide_button.dart';
import 'package:crum_mobile/widgets/ui/buttons/slide_button.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:material_ui/material_ui.dart';

// Providers
import 'package:provider/provider.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';

import './widgets/status_card.dart';

class ActiveAssignmentPanel extends StatefulWidget {
  final Assignment assignment;

  const ActiveAssignmentPanel({super.key, required this.assignment});

  @override
  State<ActiveAssignmentPanel> createState() => _ActiveAssignmentPanelState();
}

class _ActiveAssignmentPanelState extends State<ActiveAssignmentPanel> {
  final panelKey = GlobalKey<PanelState>();
  double snapPoint = 0;
  bool isExpanded = false;

  void setPanelSnapPoint(double value) {
    setState(() {
      snapPoint = value;
    });
  }

  @override
  Widget build(BuildContext context) {
    final ambulanceDataProvider = context.watch<AmbulanceDataProvider>();
    final assignment = widget.assignment;

    void handleSnap(int point) {
      if (point == 2) {
        setState(() {
          isExpanded = true;
        });
        ambulanceDataProvider.setIsReading(true);
        ambulanceDataProvider.setUnreadMessagesCount(0);
      }
      if (point == 1 || point == 0) {
        setState(() {
          isExpanded = false;
        });
        ambulanceDataProvider.setIsReading(false);
      }
    }

    return Panel(
      key: panelKey,
      onSnap: handleSnap,
      expandedIndex: 1,
      expandedMinHeight: 178,
      expandedChild: ChatCard(
        setPanel: panelKey.currentState?.animateTo ?? (_) {},
        expanded: isExpanded,
      ),
      children: [
        StatusCard(status: assignment.status, startedAt: assignment.assignedAt),

        SlideButton(
          label: 'Llegué',
          endColor: AppTheme.arrivedColor,
          onConfirmed: (reset) {
            debugPrint('SlideButton confirmed');
            reset();
          },
        ),

        DualSlideButton(
          leftLabel: 'Hospitalizar',
          rightLabel: 'Finalizar',
          leftColor: AppTheme.hospitalRequestColor,
          rightColor: AppTheme.finishedColor,
          onLeftConfirmed: (reset) {
            debugPrint('Hospitalizar confirmed');
            reset();
          },
          onRightConfirmed: (reset) {
            debugPrint('Finalizar confirmed');
            reset();
          },
        ),
      ],
    );
  }
}

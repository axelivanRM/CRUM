import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/theme/app_theme.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/assignment_request/widgets/countdown_card.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/assignment_request/widgets/description_card.dart';
import 'package:crum_mobile/widgets/ui/buttons/dual_slide_button.dart';
import 'package:crum_mobile/widgets/ui/buttons/slide_button.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:material_ui/material_ui.dart';

// Providers
import 'package:provider/provider.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';

class AssignmentRequestPanel extends StatefulWidget {
  const AssignmentRequestPanel({super.key});

  @override
  State<AssignmentRequestPanel> createState() => _AssignmentRequestPanelState();
}

class _AssignmentRequestPanelState extends State<AssignmentRequestPanel> {
  @override
  Widget build(BuildContext context) {
    return Panel(
      disableFullSnap: true,
      children: [
        CountdownCard(seconds: 15),
        DescriptionCard(
          description: 'Paciente masculino de 45 años, presenta dolor torácico intenso y dificultad para respirar. Se requiere atención médica inmediata.',
        ),
        DualSlideButton(
          leftLabel: 'Rechazar',
          rightLabel: 'Aceptar',
          leftColor: AppTheme.decline,
          rightColor: AppTheme.success,
          onLeftConfirmed: (reset) {
            debugPrint('Rechazar confirmed');
            reset();
          },
          onRightConfirmed: (reset) {
            debugPrint('Aceptar confirmed');
            reset();
          },
        ),
      ],
    );
  }
}

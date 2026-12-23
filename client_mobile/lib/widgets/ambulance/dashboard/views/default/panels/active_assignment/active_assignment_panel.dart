import 'package:crum_mobile/models/assignment.dart';
import 'package:crum_mobile/widgets/ui/panel.dart';
import 'package:material_ui/material_ui.dart';

class ActiveAssignmentPanel extends StatelessWidget {
  final Assignment assignment;

  const ActiveAssignmentPanel({super.key, required this.assignment});

  @override
  Widget build(BuildContext context) {
    return Panel(
      snapPoints: const [0.21, 0.48, 0.97],
      initialSnapPoint: 0.48,
      onSnap: (point) {
        debugPrint('Posición: $point');
      },
      child: Text('Contenido del panel'),
    );
  }
}

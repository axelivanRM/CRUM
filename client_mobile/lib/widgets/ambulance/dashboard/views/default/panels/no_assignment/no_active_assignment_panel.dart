import 'package:material_ui/material_ui.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/no_assignment/widgets/propierties_card.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/no_assignment/widgets/status_toggle.dart';
import 'package:provider/provider.dart';

class NoActiveAssignmentPanel extends StatelessWidget {
  const NoActiveAssignmentPanel({super.key});
  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AmbulanceDataProvider>();

    return Panel(
      initialSnap: 1,
      children: [
         StatusToggle(
           isAvailable: provider.isReceivingAssignments,
           onChanged: (value) {
            provider.setReceivingAssignments(value);
          },
         ),
         Row(
          children: [
            Expanded(
              child: PropiertiesCard(
                title: 'Hoy',
                value: '12',
                subtitle: 'Emergencias atendidas',
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: PropiertiesCard(
                title: 'Tiempo promedio',
                value: '8:12',
                subtitle: 'Minutos',
              ),
            ),
          ],
        ),
      ],
    );
  }
}
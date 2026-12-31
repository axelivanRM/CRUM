import 'package:material_ui/material_ui.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/no_assignment/widgets/propierties_card.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/no_assignment/widgets/status_toggle.dart';
import 'package:provider/provider.dart';

class NoActiveAssignmentPanel extends StatefulWidget {
  const NoActiveAssignmentPanel({super.key});
  
  @override
  State<NoActiveAssignmentPanel> createState() => NoActiveAssignmentPanelState();

}

class NoActiveAssignmentPanelState extends State<NoActiveAssignmentPanel> {

  @override
    void initState() {
      super.initState();
       WidgetsBinding.instance.addPostFrameCallback((_) {
      final provider = context.read<AmbulanceDataProvider>();
      print('🟢 [NoActiveAssignmentPanel] montado → enviando datos por socket');
      if(provider.isReceivingAssignments && provider.status == "AVAILABLE"){
        print('🟢 [NoActiveAssignmentPanel] montado isReceiving ${provider.isReceivingAssignments}');
        print('🟢 [NoActiveAssignmentPanel] montado ${provider.status}');
        provider.startTracking();
      }
     });
    }

  @override
    void dispose() {
      context.read<AmbulanceDataProvider>().stopTracking();
      super.dispose();
    }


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
            provider.setStatus(value ? "AVAILABLE" : "UNAVAILABLE");
            print('🟢 [NoActiveAssignmentPanel] montado isReceiving ${provider.isReceivingAssignments}');
            print('🟢 [NoActiveAssignmentPanel] montado ${provider.status}');
            if (value) {
              provider.startTracking();
            } else {
              provider.stopTracking();
            }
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
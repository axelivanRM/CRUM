import 'package:material_ui/material_ui.dart';
import 'package:provider/provider.dart';
// Layout
import 'package:crum_mobile/layouts/ambulance/ambulance_layout.dart';

// Widgets
import 'package:crum_mobile/widgets/ambulance/header/ambulance_header.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/dashboard.dart';


class AmbulanceScreen extends StatelessWidget {
  const AmbulanceScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return AmbulanceLayout(
      child: Scaffold(
        appBar: PreferredSize(
          preferredSize: const Size.fromHeight(72),
          child: const AmbulanceHeader(),
        ),
        body: Dashboard(),
      ),
    );
  }
}
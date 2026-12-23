import 'package:crum_mobile/theme/app_theme.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/map/map.dart';
import 'package:flutter/material.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/default_view.dart';

import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/active_assignment_panel.dart';

class Dashboard extends StatefulWidget {
  const Dashboard({super.key});

  @override
  State<Dashboard> createState() => _DashboardState();
}

class _DashboardState extends State<Dashboard> {
  // ---------------- STATE ----------------

  @override
  Widget build(BuildContext context) {
    return Container(
      color: AppTheme.background,
      child: Stack(
        children: [
          const Positioned.fill(child: GoogleMapView()),

          const DefaultView(),
        ],
      ),
    );
  }
}

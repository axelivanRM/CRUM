import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/active_assignment/active_assignment_panel.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class DefaultView extends StatelessWidget {
  const DefaultView({super.key});

  @override
  Widget build(BuildContext context) {
    // ---------------- PROVIDERS ----------------
    final ambulanceDataProvider = context.watch<AmbulanceDataProvider>();
    final ambulanceData = ambulanceDataProvider.ambulanceData;

    // ---------------- UI ----------------
    if (ambulanceData.isLoading) {
      return const Center(child: CircularProgressIndicator());
    }

    if (ambulanceData.activeAssignment != null) {
      return ActiveAssignmentPanel(assignment: ambulanceData.activeAssignment!);
    }

    return Container();
  }
}

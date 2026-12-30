import 'package:material_ui/material_ui.dart';

import 'package:crum_mobile/services/auth/session.dart';

import 'package:crum_mobile/widgets/ui/header/header.dart';

import 'package:crum_mobile/widgets/ambulance/header/widgets/log_out_button.dart';

class AmbulanceHeader extends StatelessWidget {
  const AmbulanceHeader({super.key});

  @override
  Widget build(BuildContext context) {
    return Header(
      subtitle: 'Ambulancia ${Session.user?.id.toString() ?? 'N/A'}',
      trailing: const LogoutButton(),
    );
  }
}

import 'package:material_ui/material_ui.dart';

import 'package:crum_mobile/services/auth/session.dart';

import 'package:crum_mobile/widgets/ui/header/header.dart';

class AmbulanceHeader extends StatelessWidget {
  const AmbulanceHeader({super.key});

  @override
  Widget build(BuildContext context) {
    return Header(
      subtitle: 'Ambulancia ${Session.user?.id.toString() ?? 'N/A'}',
    );
  }
}

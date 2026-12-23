import 'package:material_ui/material_ui.dart';

import '../../../services/auth/session.dart';
import '../../ui/header.dart';

class AmbulanceHeader extends StatelessWidget {
  const AmbulanceHeader({super.key});

  @override
  Widget build(BuildContext context) {
    return Header(
      subtitle: 'Ambulancia ${Session.user?.id.toString() ?? 'N/A'}',
    );
  }
}

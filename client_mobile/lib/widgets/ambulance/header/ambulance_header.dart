import 'package:material_ui/material_ui.dart';

import '../../../services/session_service.dart';
import '../../ui/header.dart';

class AmbulanceHeader extends StatelessWidget {
  const AmbulanceHeader({super.key});

  @override
  Widget build(BuildContext context) {
    return Header(
      subtitle: 'Ambulancia ${SessionService.user?.id.toString() ?? 'N/A'}',
    );
  }
}

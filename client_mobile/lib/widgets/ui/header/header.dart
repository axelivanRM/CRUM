import 'package:crum_mobile/theme/app_theme.dart';
import 'package:material_ui/material_ui.dart';

import 'logo.dart';

class Header extends StatelessWidget {
  final String subtitle;

  const Header({super.key, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppTheme.cardBackground,
        boxShadow: AppTheme.shadow,
      ),
      child: SafeArea(
        child: Column(
          children: [
            const CrumLogo(width: 140),
            Text(subtitle, style: AppTheme.subtitle),
          ],
        ),
      ),
    );
  }
}

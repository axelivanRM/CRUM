import 'package:crum_mobile/theme/app_theme.dart';
import 'package:material_ui/material_ui.dart';

import 'logo.dart';

class Header extends StatelessWidget {
  final String subtitle;
  final Widget? trailing;

  const Header({super.key, required this.subtitle,  this.trailing});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppTheme.cardBackground,
        boxShadow: AppTheme.shadow,
      ),
      child: SafeArea(
        child: Stack(
          children: [
            Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const CrumLogo(width: 140),
                  Text(subtitle, style: AppTheme.subtitle),
          ],
        ),
      ),
      if (trailing != null)
        Positioned(
          right: 12,
          top: 0,
          bottom: 0,
          child: Center(child: trailing!),
        )
       ],
      ),
    )
  );
}
}

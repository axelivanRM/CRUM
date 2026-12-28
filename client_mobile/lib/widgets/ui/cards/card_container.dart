import 'package:crum_mobile/theme/app_theme.dart';
import 'package:material_ui/material_ui.dart';

class CardContainer extends StatelessWidget {
  final Widget child;

  const CardContainer({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: AppTheme.paddingSm,
      width: double.infinity,
      decoration: BoxDecoration(
        color: AppTheme.cardBackground,
        borderRadius: BorderRadius.all(AppTheme.radiusMd),
        boxShadow: AppTheme.shadow,
      ),
      child: child,
    );
  }
}

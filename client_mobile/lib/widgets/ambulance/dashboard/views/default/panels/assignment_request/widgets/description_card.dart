import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';

class DescriptionCard extends StatelessWidget {
  final String description;

  const DescriptionCard({super.key, required this.description});

  @override
  Widget build(BuildContext context) {
    return CardContainer(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            padding: AppTheme.paddingText.copyWith(top: 0, bottom: 0),
            child: Text('Descripción', style: AppTheme.title),
          ),
          Container(padding: AppTheme.paddingSm / 2),
          Container(
            width: double.infinity,
            padding: AppTheme.paddingText,
            decoration: BoxDecoration(
              color: AppTheme.tertiary,
              borderRadius: BorderRadius.all(AppTheme.radiusSm),
            ),
            child: Text(
              description,
              style: AppTheme.base,
              textAlign: TextAlign.left,
            ),
          ),
        ],
      ),
    );
  }
}

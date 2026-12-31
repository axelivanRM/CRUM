import 'package:material_ui/material_ui.dart';

class CrumLogo extends StatelessWidget {
  const CrumLogo({
    super.key,
    this.width = 165,
    this.alignment = Alignment.center,
  });

  final double width;
  final AlignmentGeometry alignment;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: alignment,
      child: Image.asset(
        'assets/images/logo_crum.png',
        width: width,
        fit: BoxFit.contain,
      ),
    );
  }
}

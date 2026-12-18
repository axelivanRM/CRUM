import 'package:material_ui/material_ui.dart';

import '../logo.dart';

class Header extends StatelessWidget {
  final String subtitle;

  const Header({super.key, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // 1. Usamos el widget de tu compañero
        const CrumLogo(
          width: 120,
        ), // Ajusta el width si lo quieres más grande o pequeño
        // 2. El texto del ID de la ambulancia
        Text(
          subtitle,
          style: const TextStyle(
            fontSize: 14,
            color: Colors.grey,
            fontWeight: FontWeight.w500,
          ),
        ),
      ],
    );
  }
}

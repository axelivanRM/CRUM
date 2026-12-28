import 'package:material_ui/material_ui.dart';

class MessageContainer extends StatelessWidget {
  final String text;
  final Color color;
  // Ya no necesitamos width y height fijos

  const MessageContainer({
    super.key, 
    required this.text, 
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    // Obtenemos el ancho de la pantalla
    final screenWidth = MediaQuery.of(context).size.width;

    return Container(
      // 1. Le damos un ancho máximo (no fijo, solo un límite)
      constraints: BoxConstraints(
        maxWidth: screenWidth * 0.75, // Máximo el 75% del ancho de la pantalla
      ),
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 10.0),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(16),
      ),
      // 2. El texto se adaptará al ancho del Container
      child: Text(
        text,
        style: const TextStyle(
          fontSize: 14,
          color: Colors.black87,
        ),
      ),
    );
  }
}
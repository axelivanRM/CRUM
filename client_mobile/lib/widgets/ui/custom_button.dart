import 'package:material_ui/material_ui.dart';

class CustomButton extends StatelessWidget {
  final double? height;
  final double? width;
  final Color color;
  final String title;
  final VoidCallback onPressed;

  const CustomButton({
    super.key, 
    required this.color, 
    required this.title, 
    required this.onPressed,
    this.height, // <-- Agregué height y width aquí para que puedas pasarlos
    this.width,
  });

  @override
  Widget build(BuildContext context) { 

    return SizedBox(
      width: width,
      height: height ?? 48,
      child: ElevatedButton( // 4. Corregido 'ElevatedButton'
        onPressed: onPressed,
        style: ElevatedButton.styleFrom( // 5. Corregido 'ElevatedButton'
          backgroundColor: color, // 6. Corregido: quitamos 'Colors.'
          foregroundColor: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          padding: EdgeInsets.zero,
        ),
        child: Text(
          title,
          style: const TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
    );
  }
}
import 'package:material_ui/material_ui.dart';
import '../../ui/base_card.dart';

class EmergencyState extends StatelessWidget {
  final String title;
  final String value;    // Ej: "4:32"
  final String subtitle; // Ej: "En trayecto" o el estado
  final Color pointColor; // Opcional: Para cambiar el color del punto

  const EmergencyState({
    super.key, 
    required this.title, 
    required this.value, 
    required this.subtitle,
    this.pointColor = Colors.blue, // Por defecto azul
  });

  @override
  Widget build(BuildContext context) {
    return BaseCard(
      // Quitamos el Expanded y usamos Row directamente
      child: Row(
        children: [
          // 1. El punto de color
          Container(
            width: 12,
            height: 12,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: pointColor,
            ),
          ),
          const SizedBox(width: 12), // Espacio después del punto

          // 2. Los textos (Título y Subtítulo)
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                    color: Colors.black87,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: const TextStyle(
                    fontSize: 13,
                    color: Colors.grey,
                  ),
                ),
              ],
            ),
          ),

          // 3. El tiempo y el icono del reloj
          Row(
            children: [
              const Icon(
                Icons.access_time, // Icono de reloj
                size: 16,
                color: Colors.grey,
              ),
              const SizedBox(width: 4),
              Text(
                value,
                style: const TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.w600,
                  color: Colors.black54,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
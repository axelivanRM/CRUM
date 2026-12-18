import 'package:material_ui/material_ui.dart';

class MapPlaceholder extends StatelessWidget {
  const MapPlaceholder({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      height: double.infinity,
      color: const Color(0xFFE9E8E5),
      child: Stack(
        children: [
          Positioned.fill(child: CustomPaint(painter: _MapBackgroundPainter())),

          const Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.map_outlined, size: 48, color: Color(0xFF999999)),
                SizedBox(height: 8),
                Text(
                  'Espacio reservado para Google Maps',
                  style: TextStyle(color: Color(0xFF777777), fontSize: 13),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MapBackgroundPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final roadPaint = Paint()
      ..color = Colors.white
      ..strokeWidth = 13
      ..style = PaintingStyle.stroke;

    final minorRoadPaint = Paint()
      ..color = const Color(0xFFD4D2CE)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    final paths = [
      Path()
        ..moveTo(0, size.height * 0.2)
        ..lineTo(size.width, size.height * 0.7),
      Path()
        ..moveTo(size.width * 0.2, 0)
        ..lineTo(size.width * 0.7, size.height),
      Path()
        ..moveTo(size.width, size.height * 0.1)
        ..lineTo(size.width * 0.1, size.height * 0.9),
    ];

    for (final path in paths) {
      canvas.drawPath(path, roadPaint);
      canvas.drawPath(path, minorRoadPaint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) {
    return false;
  }
}

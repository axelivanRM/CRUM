import 'package:material_ui/material_ui.dart';

class AmbulanceStatus extends StatelessWidget {
  final String status;

  const AmbulanceStatus({super.key, required this.status});

  @override
  Widget build(BuildContext context) {
    final bool isInService = status == 'ON_SCENE';

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 13),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(30),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.08),
            blurRadius: 8,
            offset: const Offset(0, 3),
          ),
        ],
      ),
      child: Row(
        children: [
          Container(
            width: 11,
            height: 11,
            decoration: BoxDecoration(
              color: isInService
                  ? const Color(0xFFD94B55)
                  : const Color(0xFF3979D5),
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color:
                      (isInService
                              ? const Color(0xFFD94B55)
                              : const Color(0xFF3979D5))
                          .withValues(alpha: 0.3),
                  blurRadius: 7,
                  spreadRadius: 3,
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Text(
            status,
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
          ),
          const Spacer(),
          if (!isInService) ...[
            const Icon(Icons.access_time, size: 17, color: Colors.grey),
            const SizedBox(width: 5),
            const Text(
              '4:32',
              style: TextStyle(color: Colors.grey, fontSize: 13),
            ),
          ],
        ],
      ),
    );
  }
}

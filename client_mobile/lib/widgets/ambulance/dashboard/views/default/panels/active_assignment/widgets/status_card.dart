import 'dart:async';

import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';

class StatusCard extends StatefulWidget {
  final String status;
  final DateTime startedAt;

  const StatusCard({super.key, required this.status, required this.startedAt});

  @override
  State<StatusCard> createState() => _StatusCardState();
}

class _StatusCardState extends State<StatusCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _statusIndicatorController;
  late Timer _timer;

  @override
  void initState() {
    super.initState();

    // Status indicator animation
    _statusIndicatorController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1200),
    )..repeat(reverse: true);

    // Timer to update the elapsed time every second
    _timer = Timer.periodic(const Duration(seconds: 1), (_) => setState(() {}));
  }

  @override
  void dispose() {
    _statusIndicatorController.dispose();
    _timer.cancel();
    super.dispose();
  }

  // Status color based on the assignment status
  Color get statusColor {
    switch (widget.status) {
      case 'EN_ROUTE':
        return AppTheme.enRouteColor;
      case 'ON_SCENE':
        return AppTheme.onSceneColor;
      case 'HOSPITAL_REQUEST':
        return AppTheme.hospitalRequestColor;
      case 'ON_HOSPITAL':
        return AppTheme.onHospitalColor;
      case 'CONNECTION_LOST':
        return AppTheme.connectionLostColor;
      default:
        return AppTheme.connectionLostColor;
    }
  }

  String get statusText {
    switch (widget.status) {
      case 'EN_ROUTE':
        return 'En trayecto';
      case 'ON_SCENE':
        return 'En servicio';
      case 'HOSPITAL_REQUEST':
        return 'Solicitando hospital';
      case 'ON_HOSPITAL':
        return 'En hospital';
      case 'CONNECTION_LOST':
        return 'Sin conexión';
      default:
        return 'Estado desconocido';
    }
  }

  // Elapsed time since the assignment started
  String get elapsedTime {
    final elapsed = DateTime.now().difference(widget.startedAt);

    final hours = elapsed.inHours;
    final minutes = elapsed.inMinutes.remainder(60);
    final seconds = elapsed.inSeconds.remainder(60);

    if (hours > 0) {
      return '$hours:${minutes.toString().padLeft(2, '0')}:'
          '${seconds.toString().padLeft(2, '0')}';
    }

    return '$minutes:${seconds.toString().padLeft(2, '0')}';
  }

  @override
  Widget build(BuildContext context) {
    return CardContainer(
      child: Container(
        padding: AppTheme.paddingText,
        child: Row(
          children: [
            // Status indicator with glow effect
            AnimatedBuilder(
              animation: _statusIndicatorController,
              builder: (context, child) {
                final glow = _statusIndicatorController.value;

                return Container(
                  width: 16,
                  height: 16,
                  decoration: BoxDecoration(
                    color: statusColor,
                    shape: BoxShape.circle,
                    boxShadow: [
                      BoxShadow(
                        color: statusColor.withValues(
                          alpha: 0.15 + (glow * 0.5),
                        ),
                        blurRadius: 8 + (glow * 2),
                        spreadRadius: 2 + (glow * 2),
                      ),
                    ],
                  ),
                );
              },
            ),

            const SizedBox(width: 18),

            // Status text
            Expanded(child: Text(statusText, style: AppTheme.title)),

            // Timer icon and elapsed time
            FaIcon(
              FontAwesomeIcons.clock,
              size: AppTheme.title.fontSize,
              color: AppTheme.subtitle.color,
            ),
            const SizedBox(width: 8),
            Text(elapsedTime, style: AppTheme.subtitle),
          ],
        ),
      ),
    );
  }
}

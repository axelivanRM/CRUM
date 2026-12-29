import 'dart:async';

import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';
import 'package:crum_mobile/widgets/ui/cards/card_container.dart';

class CountdownCard extends StatefulWidget {
  final int seconds;

  const CountdownCard({super.key, required this.seconds});

  @override
  State<CountdownCard> createState() => _CountdownCardState();
}

class _CountdownCardState extends State<CountdownCard>
    with TickerProviderStateMixin {
  late AnimationController _statusIndicatorController;
  late AnimationController _timerBlinkController;

  Timer? _timer;

  late int _remainingSeconds;

  static const Color _criticalColor = Color(0xFFE53935);
  static const Color _normalColor = Color(0xFF999999);

  bool get isCritical =>
      _remainingSeconds > 0 && _remainingSeconds <= widget.seconds / 3;

  @override
  void initState() {
    super.initState();

    _remainingSeconds = widget.seconds.clamp(0, double.infinity).toInt();

    // Animación independiente del indicador de estado.
    _statusIndicatorController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1200),
    )..repeat(reverse: true);

    // Animación independiente del temporizador.
    _timerBlinkController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 500),
    );

    // Temporizador regresivo.
    if (_remainingSeconds > 0) {
      _timer = Timer.periodic(const Duration(seconds: 1), (_) {
        if (_remainingSeconds > 0) {
          setState(() {
            _remainingSeconds--;
          });

          // Inicia el parpadeo al entrar en el tercio crítico.
          if (isCritical && !_timerBlinkController.isAnimating) {
            _timerBlinkController.repeat(reverse: true);
          }
        }

        // Detiene el temporizador al llegar a cero.
        if (_remainingSeconds <= 0) {
          _timer?.cancel();
          _timer = null;
          _timerBlinkController.stop();
        }
      });
    }
  }

  @override
  void dispose() {
    _timer?.cancel();

    _statusIndicatorController.dispose();
    _timerBlinkController.dispose();

    super.dispose();
  }

  String get remainingTime => '${_remainingSeconds}s';

  @override
  Widget build(BuildContext context) {
    return CardContainer(
      child: Container(
        padding: AppTheme.paddingText,
        child: Row(
          children: [
            // Indicador de estado: conserva su animación original.
            AnimatedBuilder(
              animation: _statusIndicatorController,
              builder: (context, child) {
                final glow = _statusIndicatorController.value;

                return Container(
                  width: 16,
                  height: 16,
                  decoration: BoxDecoration(
                    color: AppTheme.assignmentRequestColor,
                    shape: BoxShape.circle,
                    boxShadow: [
                      BoxShadow(
                        color: AppTheme.assignmentRequestColor.withValues(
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

            // Texto de estado.
            Expanded(
              child: Text('Solicitud de asignación', style: AppTheme.title),
            ),

            // Icono y contador: parpadean independientemente.
            AnimatedBuilder(
              animation: _timerBlinkController,
              builder: (context, child) {
                final color = isCritical
                    ? AppTheme.alert.withValues(
                        alpha: 0.15 + (_timerBlinkController.value * 0.85),
                      )
                    : AppTheme.subtitle.color;

                return Row(
                  children: [
                    FaIcon(
                      FontAwesomeIcons.solidHourglassHalf,
                      size: AppTheme.title.fontSize,
                      color: color,
                    ),
                    const SizedBox(width: 8),
                    Text(
                      remainingTime,
                      style: AppTheme.subtitle.copyWith(color: color),
                    ),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

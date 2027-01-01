import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

class SlideButton extends StatefulWidget {
  /// Recibe [reset] para cancelar la carga y regresar el botón.
  final void Function(VoidCallback reset) onConfirmed;
  final String label;
  final Color startColor;
  final Color? startTextColor;
  final Color endColor;
  final Color? endTextColor;

  const SlideButton({
    super.key,
    required this.onConfirmed,
    required this.label,
    this.startColor = AppTheme.primary,
    this.endColor = AppTheme.primary,
    this.startTextColor = AppTheme.primaryForeground,
    this.endTextColor = AppTheme.primaryForeground,
  });

  @override
  State<SlideButton> createState() => _SlideButtonState();
}

class _SlideButtonState extends State<SlideButton>
    with SingleTickerProviderStateMixin {
  static final _iconSize = AppTheme.subtitle.fontSize!;

  late final AnimationController _progress = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 300),
  );
  bool _done = false;
  bool _loading = false;

  Future<void> _complete() async {
    if (_done) return;
    _done = true;
    await _progress.animateTo(1, curve: Curves.easeOut);
    if (!mounted) return;
    setState(() => _loading = true);
    widget.onConfirmed(_reset);
  }

  Future<void> _reset() async {
    if (!mounted || !_loading) return;
    setState(() => _loading = false);
    await _progress.animateBack(0, curve: Curves.easeOutCubic);
    _done = false; // permite volver a deslizar
  }

  void _release() {
    if (_done) return;
    if (_progress.value > 0.85) {
      _complete();
    } else {
      _progress.animateBack(0, curve: Curves.easeOutCubic);
    }
  }

  @override
  void dispose() {
    _progress.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final padding = AppTheme.paddingSm.horizontal;
    final thumbSize = _iconSize + (AppTheme.paddingSm * 1.625).horizontal;

    return Semantics(
      button: true,
      label: widget.label,
      onTap: _complete, // para lectores de pantalla
      child: LayoutBuilder(
        builder: (context, constraints) {
          final travel = constraints.maxWidth - thumbSize - padding;

          return AnimatedBuilder(
            animation: _progress,
            builder: (context, _) {
              final t = _progress.value;
              final color = Color.lerp(widget.startColor, widget.endColor, t)!;

              return Container(
                padding: AppTheme.paddingSm,
                decoration: BoxDecoration(
                  color: color,
                  borderRadius: BorderRadius.all(AppTheme.radiusMd),
                  boxShadow: [
                    // Base shadow
                    AppTheme.shadow.first.copyWith(
                      color: AppTheme.shadow.first.color.withValues(
                        alpha: 0.25 * (1 - t * 2).clamp(0.0, 1.0),
                      ),
                    ),
                    // Glow effect
                    BoxShadow(
                      color: color.withValues(alpha: t * 0.64),
                      blurRadius: t * 11,
                      spreadRadius: t * 7,
                    ),
                  ],
                ),
                child: Stack(
                  alignment: Alignment.center,
                  children: [
                    Center(
                      child: ExcludeSemantics(
                        child: Text(
                          widget.label,
                          style: AppTheme.title.copyWith(
                            color: Color.lerp(
                              widget.startTextColor,
                              widget.endTextColor,
                              t,
                            ),
                          ),
                        ),
                      ),
                    ),
                    Align(
                      alignment: Alignment(t * 2 - 1, 0),
                      child: GestureDetector(
                        onHorizontalDragUpdate: (details) {
                          if (_done) return;
                          _progress.value += details.delta.dx / travel;
                        },
                        onHorizontalDragEnd: (_) => _release(),
                        onHorizontalDragCancel: _release,
                        child: Container(
                          padding: AppTheme.paddingSm * 1.625,
                          decoration: const BoxDecoration(
                            color: AppTheme.cardBackground,
                            shape: BoxShape.circle,
                          ),
                          child: SizedBox.square(
                            dimension: _iconSize,
                            child: _loading
                                ? const CircularProgressIndicator(
                                    strokeWidth: 2.5,
                                    color: AppTheme.cardForeground,
                                  )
                                : Padding(
                                    padding: const EdgeInsets.only(left: 2),
                                    child: FaIcon(
                                      FontAwesomeIcons.chevronRight,
                                      size: _iconSize,
                                      color: AppTheme.cardForeground,
                                    ),
                                  ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              );
            },
          );
        },
      ),
    );
  }
}

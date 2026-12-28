import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

class DualSlideButton extends StatefulWidget {
  final void Function(VoidCallback reset) onLeftConfirmed;
  final void Function(VoidCallback reset) onRightConfirmed;

  final String leftLabel;
  final String rightLabel;

  final Color baseColor;
  final Color leftColor;
  final Color rightColor;

  final Color? baseTextColor;
  final Color? leftTextColor;
  final Color? rightTextColor;

  const DualSlideButton({
    super.key,
    required this.onLeftConfirmed,
    required this.onRightConfirmed,
    required this.leftLabel,
    required this.rightLabel,
    this.baseColor = AppTheme.primary,
    this.leftColor = AppTheme.primary,
    this.rightColor = AppTheme.primary,
    this.baseTextColor = AppTheme.primaryForeground,
    this.leftTextColor = AppTheme.primaryForeground,
    this.rightTextColor = AppTheme.primaryForeground,
  });

  @override
  State<DualSlideButton> createState() => _DualSlideButtonState();
}

class _DualSlideButtonState extends State<DualSlideButton>
    with SingleTickerProviderStateMixin {
  static final _iconSize = AppTheme.subtitle.fontSize!;

  /// -1 = left, 0 = center, 1 = right.
  late final AnimationController _position = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 300),
    lowerBound: -1,
    upperBound: 1,
    value: 0,
  );

  bool _done = false;
  bool _loading = false;

  Future<void> _complete(double side) async {
    if (_done) return;
    _done = true;
    await _position.animateTo(side, curve: Curves.easeOut);
    if (!mounted) return;
    setState(() => _loading = true);

    if (side < 0) {
      widget.onLeftConfirmed(_reset);
    } else {
      widget.onRightConfirmed(_reset);
    }
  }

  Future<void> _reset() async {
    if (!mounted || !_loading) return;
    setState(() => _loading = false);
    await _position.animateBack(0, curve: Curves.easeOutCubic);
    _done = false;
  }

  void _release() {
    if (_done) return;
    if (_position.value.abs() > 0.85) {
      _complete(_position.value.sign);
    } else {
      _position.animateBack(0, curve: Curves.easeOutCubic);
    }
  }

  @override
  void dispose() {
    _position.dispose();
    super.dispose();
  }

  /// [position] goes from -1 to 1, [clearance] is the width of the circle.
  Widget _label(
    String text,
    Color? color,
    double side,
    double position,
    double clearance,
  ) {
    final toward = (position * side).clamp(0.0, 1.0);
    final away = (-position * side).clamp(0.0, 1.0);

    final label = Semantics(
      button: true,
      label: text,
      onTap: () => _complete(side),
      child: ExcludeSemantics(
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(text, style: AppTheme.title.copyWith(color: color)),
        ),
      ),
    );

    return Expanded(
      child: Transform.translate(
        offset: Offset(-side * clearance * toward, 0),
        child: Opacity(opacity: 1 - away, child: label),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final padding = AppTheme.paddingSm.horizontal;
    final thumbSize = _iconSize + (AppTheme.paddingSm * 1.625).horizontal;

    return LayoutBuilder(
      builder: (context, constraints) {
        final travel = (constraints.maxWidth - thumbSize - padding) / 2;

        return AnimatedBuilder(
          animation: _position,
          builder: (context, _) {
            final position = _position.value;
            final t = position.abs();
            final isLeft = position < 0;

            final color = Color.lerp(
              widget.baseColor,
              isLeft ? widget.leftColor : widget.rightColor,
              t,
            )!;
            final textColor = Color.lerp(
              widget.baseTextColor,
              isLeft ? widget.leftTextColor : widget.rightTextColor,
              t,
            );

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
                    color: color.withValues(alpha: t * 0.72),
                    blurRadius: t * 11,
                    spreadRadius: t * 7,
                  ),
                ],
              ),
              child: Stack(
                alignment: Alignment.center,
                children: [
                  Row(
                    children: [
                      _label(
                        widget.leftLabel,
                        textColor,
                        -1,
                        position,
                        thumbSize,
                      ),
                      SizedBox(width: thumbSize),
                      _label(
                        widget.rightLabel,
                        textColor,
                        1,
                        position,
                        thumbSize,
                      ),
                    ],
                  ),
                  Align(
                    heightFactor: 1,
                    alignment: Alignment(position, 0),
                    child: GestureDetector(
                      onHorizontalDragUpdate: (details) {
                        if (_done) return;
                        _position.value += details.delta.dx / travel;
                      },
                      onHorizontalDragEnd: (_) => _release(),
                      onHorizontalDragCancel: _release,
                      child: _thumb(),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  Widget _thumb() {
    return ExcludeSemantics(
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
              : OverflowBox(
                  minWidth: _iconSize * 1.8,
                  maxWidth: _iconSize * 1.8,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      FaIcon(
                        FontAwesomeIcons.chevronLeft,
                        size: _iconSize,
                        color: AppTheme.cardForeground,
                      ),
                      FaIcon(
                        FontAwesomeIcons.chevronRight,
                        size: _iconSize,
                        color: AppTheme.cardForeground,
                      ),
                    ],
                  ),
                ),
        ),
      ),
    );
  }
}

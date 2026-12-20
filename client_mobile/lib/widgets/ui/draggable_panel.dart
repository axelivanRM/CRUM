import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';

class DraggablePanel extends StatefulWidget {
  final Widget child;

  // Alturas relativas al espacio disponible (0.0 - 1.0).
  final List<double> snapPoints;

  final double initialSnapPoint;
  final Duration animationDuration;
  final ValueChanged<double>? onSnap;

  const DraggablePanel({
    super.key,
    required this.child,
    required this.snapPoints,
    this.initialSnapPoint = 0.15,
    this.animationDuration = const Duration(milliseconds: 250),
    this.onSnap,
  }) : assert(snapPoints.length > 0),
       assert(initialSnapPoint >= 0 && initialSnapPoint <= 1);

  @override
  State<DraggablePanel> createState() => _DraggablePanelState();
}

class _DraggablePanelState extends State<DraggablePanel> {
  late double currentHeight;
  double availableHeight = 0;

  bool isDragging = false;

  @override
  void initState() {
    super.initState();
    currentHeight = _nearestSnapPoint(widget.initialSnapPoint);
  }

  double get minPoint => widget.snapPoints.reduce((a, b) => a < b ? a : b);

  double get maxPoint => widget.snapPoints.reduce((a, b) => a > b ? a : b);

  double _nearestSnapPoint(double value) {
    return widget.snapPoints.reduce(
      (a, b) => (a - value).abs() < (b - value).abs() ? a : b,
    );
  }

  void onDragStart(DragStartDetails details) {
    setState(() {
      isDragging = true;
    });
  }

  void onDragUpdate(DragUpdateDetails details) {
    if (availableHeight <= 0) return;

    setState(() {
      currentHeight = (currentHeight - details.delta.dy / availableHeight)
          .clamp(minPoint, maxPoint);
    });
  }

  void onDragEnd(DragEndDetails details) {
    if (availableHeight <= 0) return;

    final velocity = -details.velocity.pixelsPerSecond.dy / availableHeight;

    double target;

    if (velocity.abs() > 0.5) {
      final candidates = widget.snapPoints
          .where(
            (point) =>
                velocity > 0 ? point > currentHeight : point < currentHeight,
          )
          .toList();

      if (candidates.isNotEmpty) {
        candidates.sort(
          (a, b) =>
              (a - currentHeight).abs().compareTo((b - currentHeight).abs()),
        );

        target = candidates.first;
      } else {
        target = _nearestSnapPoint(currentHeight);
      }
    } else {
      target = _nearestSnapPoint(currentHeight);
    }

    setState(() {
      isDragging = false;
      currentHeight = target;
    });

    widget.onSnap?.call(target);
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        availableHeight = constraints.maxHeight;

        return Align(
          alignment: Alignment.bottomCenter,
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onVerticalDragStart: onDragStart,
            onVerticalDragUpdate: onDragUpdate,
            onVerticalDragEnd: onDragEnd,
            child: AnimatedContainer(
              duration: isDragging ? Duration.zero : widget.animationDuration,
              curve: Curves.easeOutQuad,
              height: availableHeight * currentHeight,
              width: double.infinity,
              decoration: BoxDecoration(
                color: AppTheme.background,
                borderRadius: BorderRadius.vertical(top: AppTheme.radiusLg),
                boxShadow: AppTheme.shadowTop,
              ),
              child: Column(
                children: [
                  const SizedBox(height: 8),
                  Container(
                    width: 48,
                    height: 5,
                    decoration: BoxDecoration(
                      color: AppTheme.backgroundForeground,
                      borderRadius: BorderRadius.all(AppTheme.radiusFull),
                    ),
                  ),
                  const SizedBox(height: 3),
                  Expanded(child: widget.child),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

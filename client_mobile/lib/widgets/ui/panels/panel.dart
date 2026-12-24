import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/widgets.dart';

import 'dart:math' as math;

class Panel extends StatefulWidget {
  final List<Widget> children;

  final List<double> snapPoints;

  final double initialSnapPoint;
  final Duration animationDuration;
  final ValueChanged<double>? onSnap;

  const Panel({
    super.key,
    required this.children,
    required this.snapPoints,
    this.initialSnapPoint = 0.15,
    this.animationDuration = const Duration(milliseconds: 300),
    this.onSnap,
  }) : assert(snapPoints.length > 0),
       assert(initialSnapPoint >= 0 && initialSnapPoint <= 1);

  @override
  State<Panel> createState() => PanelState();
}

class PanelState extends State<Panel> {
  late double currentHeight;
  double availableHeight = 0;

  bool isDragging = false;

  void animateTo(double snapPoint) {
    final target = _nearestSnapPoint(snapPoint);

    setState(() {
      isDragging = false;
      currentHeight = target;
    });

    widget.onSnap?.call(target);
  }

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
              child: Stack(
                children: [
                  const SizedBox(height: 6),
                  Positioned(
                    top: 6,
                    left: 0,
                    right: 0,
                    child: Center(
                      child: Container(
                        width: 48,
                        height: 5,
                        decoration: BoxDecoration(
                          color: AppTheme.backgroundForeground,
                          borderRadius: BorderRadius.all(AppTheme.radiusFull),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 4),
                  Positioned.fill(
                    child: ClipRect(
                      child: LayoutBuilder(
                        builder: (context, box) {
                          final minHeight = math.max(
                            0.0,
                            availableHeight * widget.initialSnapPoint - 15,
                          );
                          final height = math.max(box.maxHeight, minHeight);

                          return OverflowBox(
                            alignment: Alignment.topCenter,
                            minHeight: height,
                            maxHeight: height,
                            child: Padding(
                              padding: AppTheme.paddingMd,
                              child: Column(
                                children: [
                                  for (
                                    int i = 0;
                                    i < widget.children.length;
                                    i++
                                  ) ...[
                                    if (i > 0)
                                      SizedBox(
                                        height: AppTheme.paddingMd.vertical / 2,
                                      ),
                                    widget.children[i],
                                  ],
                                ],
                              ),
                            ),
                          );
                        },
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

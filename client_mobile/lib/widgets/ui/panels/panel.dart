import 'package:crum_mobile/theme/app_theme.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// Panel inferior con 3 snaps:
///   0 -> solo se ve el primer hijo
///   1 -> se ven todos los hijos
///   2 -> ocupa el 97% de la altura disponible
class Panel extends StatefulWidget {
  final List<Widget> children;

  /// Ocupa el espacio sobrante, así que
  /// por dentro puede usar Expanded o ListView.
  final Widget? expandedChild;

  /// Posición de [expandedChild] entre [children]: 0 es antes del primero.
  /// Si es null, va al final.
  final int? expandedIndex;

  /// Altura mínima de [expandedChild].
  final double expandedMinHeight;

  /// Índice del snap inicial: 0, 1 o 2.
  final int initialSnap;
  final Duration animationDuration;
  final ValueChanged<int>? onSnap;

  const Panel({
    super.key,
    required this.children,
    this.expandedChild,
    this.expandedIndex,
    this.expandedMinHeight = 200,
    this.initialSnap = 0,
    this.animationDuration = const Duration(milliseconds: 300),
    this.onSnap,
  }) : assert(children.length > 0),
       assert(initialSnap >= 0 && initialSnap <= 2),
       assert(
         expandedIndex == null ||
             (expandedIndex >= 0 && expandedIndex <= children.length),
       );

  @override
  State<Panel> createState() => PanelState();
}

class PanelState extends State<Panel> {
  static const double _maxFraction = 0.97;
  static const double _flingVelocity = 0.5;

  late int currentSnap = widget.initialSnap;

  double _availableHeight = 0;
  double _firstChildHeight = 0;
  double _beforeHeight = 0; // children antes de expandedChild
  double _afterHeight = 0; // children después de expandedChild

  double get _gap => AppTheme.paddingMd.vertical / 2;

  int get _expandedIndex => widget.expandedChild == null
      ? widget.children.length
      : widget.expandedIndex ?? widget.children.length;

  /// Todo lo que no es expandedChild: children, separaciones y padding.
  double get _fixedHeight {
    var height = _beforeHeight + _afterHeight + AppTheme.paddingMd.vertical;

    if (widget.expandedChild != null) {
      if (_expandedIndex > 0) height += _gap;
      if (_expandedIndex < widget.children.length) height += _gap;
    }

    return height;
  }

  /// Altura en píxeles mientras se arrastra; null si no hay arrastre.
  double? _dragHeight;

  @override
  void initState() {
    super.initState();
    currentSnap = widget.initialSnap;
  }

  /// Alturas en píxeles de los 3 snaps.
  List<double> get _snapHeights {
    final maxHeight = _availableHeight * _maxFraction;
    final expandedMin = widget.expandedChild == null
        ? 0.0
        : widget.expandedMinHeight;

    // Si expandedChild va primero, el snap 0 lo muestra a él.
    final first =
        AppTheme.paddingMd.vertical +
        (_expandedIndex == 0 ? expandedMin : _firstChildHeight);

    final content = _fixedHeight + expandedMin;

    return [
      first.clamp(0.0, maxHeight),
      content.clamp(0.0, maxHeight),
      maxHeight,
    ];
  }

  double get _currentHeight => _dragHeight ?? _snapHeights[currentSnap];

  void animateTo(int snap) {
    assert(snap >= 0 && snap <= 2);

    setState(() {
      _dragHeight = null;
      currentSnap = snap;
    });

    widget.onSnap?.call(snap);
  }

  int _nearestSnap(double height) {
    final heights = _snapHeights;
    var nearest = 0;

    for (var i = 1; i < heights.length; i++) {
      if ((heights[i] - height).abs() < (heights[nearest] - height).abs()) {
        nearest = i;
      }
    }

    return nearest;
  }

  void _onDragStart(DragStartDetails details) {
    setState(() => _dragHeight = _currentHeight);
  }

  void _onDragUpdate(DragUpdateDetails details) {
    final heights = _snapHeights;

    setState(() {
      _dragHeight = (_currentHeight - details.delta.dy).clamp(
        heights.first,
        heights.last,
      );
    });
  }

  void _onDragEnd(DragEndDetails details) {
    if (_availableHeight <= 0) return;

    final heights = _snapHeights;
    final height = _currentHeight;
    final velocity = -details.velocity.pixelsPerSecond.dy / _availableHeight;

    var target = _nearestSnap(height);

    if (velocity > _flingVelocity) {
      // Siguiente snap hacia arriba.
      final next = heights.indexWhere((h) => h > height + 0.5);
      if (next != -1) target = next;
    } else if (velocity < -_flingVelocity) {
      // Siguiente snap hacia abajo.
      final previous = heights.lastIndexWhere((h) => h < height - 0.5);
      if (previous != -1) target = previous;
    }

    animateTo(target);
  }

  void _onDragCancel() {
    if (_dragHeight == null) return;
    animateTo(_nearestSnap(_currentHeight));
  }

  void _onFirstChildHeight(double height) {
    if (!mounted) return;
    setState(() => _firstChildHeight = height);
  }

  void _onBeforeHeight(double height) {
    if (!mounted) return;
    setState(() => _beforeHeight = height);
  }

  void _onAfterHeight(double height) {
    if (!mounted) return;
    setState(() => _afterHeight = height);
  }

  /// Los children desde [start] hasta antes de [end].
  Widget _buildGroup(int start, int end, ValueChanged<double> onHeight) {
    return _MeasureHeight(
      onChange: onHeight,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (int i = start; i < end; i++) ...[
            if (i > start) SizedBox(height: _gap),
            if (i == 0)
              _MeasureHeight(
                onChange: _onFirstChildHeight,
                child: widget.children[i],
              )
            else
              widget.children[i],
          ],
        ],
      ),
    );
  }

  Widget _buildContent(double panelHeight) {
    final index = _expandedIndex;
    final count = widget.children.length;
    final remaining = panelHeight - _fixedHeight;

    return Padding(
      padding: AppTheme.paddingMd,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          _buildGroup(0, index, _onBeforeHeight),
          if (widget.expandedChild != null) ...[
            if (index > 0) SizedBox(height: _gap),
            SizedBox(
              width: double.infinity,
              height: remaining < widget.expandedMinHeight
                  ? widget.expandedMinHeight
                  : remaining,
              child: widget.expandedChild,
            ),
            if (index < count) SizedBox(height: _gap),
          ],
          _buildGroup(index, count, _onAfterHeight),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        _availableHeight = constraints.maxHeight;

        return Align(
          alignment: Alignment.bottomCenter,
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onVerticalDragStart: _onDragStart,
            onVerticalDragUpdate: _onDragUpdate,
            onVerticalDragEnd: _onDragEnd,
            onVerticalDragCancel: _onDragCancel,
            child: AnimatedContainer(
              duration: _dragHeight != null
                  ? Duration.zero
                  : widget.animationDuration,
              curve: Curves.easeOutQuad,
              height: _currentHeight,
              width: double.infinity,
              decoration: BoxDecoration(
                color: AppTheme.background,
                borderRadius: BorderRadius.vertical(top: AppTheme.radiusLg),
                boxShadow: AppTheme.shadowTop,
              ),
              child: Stack(
                children: [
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
                  Positioned.fill(
                    child: ClipRect(
                      // box.maxHeight es la altura animada del panel.
                      child: LayoutBuilder(
                        builder: (context, box) => OverflowBox(
                          alignment: Alignment.topCenter,
                          minHeight: 0,
                          maxHeight: double.infinity,
                          child: _buildContent(box.maxHeight),
                        ),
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

/// Avisa cada vez que cambia la altura de su hijo.
class _MeasureHeight extends SingleChildRenderObjectWidget {
  final ValueChanged<double> onChange;

  const _MeasureHeight({required this.onChange, required super.child});

  @override
  RenderObject createRenderObject(BuildContext context) =>
      _RenderMeasureHeight(onChange);

  @override
  void updateRenderObject(
    BuildContext context,
    _RenderMeasureHeight renderObject,
  ) {
    renderObject.onChange = onChange;
  }
}

class _RenderMeasureHeight extends RenderProxyBox {
  ValueChanged<double> onChange;
  double? _lastHeight;

  _RenderMeasureHeight(this.onChange);

  @override
  void performLayout() {
    super.performLayout();

    final height = size.height;
    if (height == _lastHeight) return;
    _lastHeight = height;

    // No se puede llamar a setState durante el layout.
    WidgetsBinding.instance.addPostFrameCallback((_) => onChange(height));
  }
}

import 'package:flutter/widgets.dart';

abstract final class AppTheme {
  static const _rem = 16.0;
  // ---------------- COLORS ----------------
  static const primary = Color(0xFF6750A4);
  static const primaryForeground = Color(0xFFFDFCFC);

  static const secondary = Color(0xFFd4CCE4);
  static const secondaryForeground = Color(0xFF1E1E1E);

  static const tertiary = Color(0xFFE9EBED);
  static const tertiaryForeground = Color(0xFF1E1E1E);

  static const background = Color(0xFFF8F8F8);
  static const backgroundForeground = Color(0xFFD9D9D9);

  static const cardBackground = Color(0xFFFDFCFC);
  static const cardForeground = Color(0xFF1E1E1E);

  static const success = Color(0xFF73CE45);
  static const decline = Color(0xFFCE4545);
  static const warning = Color(0xFFF59E0B);
  static const error = Color(0xFFCE4545);
  static const alert = Color(0xFFCE4545);
  static const alertForeground = Color(0xFFFDFCFC);
  static const disabled = Color(0xFF888888);

  static const assignmentRequestColor = Color(0xFFFFE500);
  static const enRouteColor = Color(0xFF4577CE);
  static const arrivedColor = Color(0xFF4577CE);
  static const onSceneColor = Color(0xFFCE4545);
  static const hospitalRequestColor = Color(0xFFDC85D8);
  static const onHospitalColor = Color(0xFFDC85D8);
  static const finishedColor = Color(0xFFCE4545);
  static const connectionLostColor = Color(0xFF888888);

  // ---------------- TEXT ----------------
  static const title = TextStyle(
    fontSize: _rem * 1.375,
    color: Color(0xFF1E1E1E),
    fontWeight: FontWeight.w800,
  );
  static const subtitle = TextStyle(
    fontSize: _rem,
    color: Color(0xFF888888),
    fontWeight: FontWeight.w800,
  );
  static const base = TextStyle(
    fontSize: _rem * 0.875,
    color: Color(0xFF1E1E1E),
    fontWeight: FontWeight.w400,
  );
  static const small = TextStyle(
    fontSize: _rem * 0.625,
    color: Color(0xFF888888),
    fontWeight: FontWeight.w400,
  );

  // ---------------- SHADOWS ----------------
  static final shadow = [
    BoxShadow(color: Color(0x15000000), offset: Offset(0, 4), blurRadius: 8),
  ];
  static final shadowTop = [
    BoxShadow(color: Color(0x15000000), offset: Offset(0, -4), blurRadius: 8),
  ];
  static final glow = [
    BoxShadow(color: Color(0x156750A4), blurRadius: 8, spreadRadius: 2),
  ];

  // ---------------- PADDING ----------------
  static const paddingSm = EdgeInsets.all(_rem * 0.5);
  static const paddingMd = EdgeInsets.all(_rem * 1);
  static const paddingText = EdgeInsets.symmetric(
    horizontal: _rem * 0.75,
    vertical: _rem * 0.5,
  );

  // ---------------- BORDER RADIUS ----------------
  static const radiusSm = Radius.circular(_rem * 1.25);
  static const radiusMd = Radius.circular(_rem * 1.75);
  static const radiusLg = Radius.circular(_rem * 3);
  static const radiusFull = Radius.circular(999);
}

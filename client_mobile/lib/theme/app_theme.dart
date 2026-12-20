import 'package:flutter/widgets.dart';

abstract final class AppTheme {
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

  static const success = Color(0xFF16A34A);
  static const warning = Color(0xFFF59E0B);
  static const error = Color(0xFFDC2626);

  // ---------------- TEXT ----------------
  static const subtitle = TextStyle(
    fontSize: 16,
    color: Color(0xFF888888),
    fontWeight: FontWeight.w800,
  );

  // ---------------- SHADOWS ----------------
  static final shadow = [
    BoxShadow(color: Color(0x15000000), offset: Offset(0, 4), blurRadius: 8),
  ];
  static final shadowTop = [
    BoxShadow(color: Color(0x15000000), offset: Offset(0, -4), blurRadius: 8),
  ];

  // ---------------- BORDER RADIUS ----------------
  static const radiusLg = Radius.circular(36);
  static const radiusFull = Radius.circular(999);
}

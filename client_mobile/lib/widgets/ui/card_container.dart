import 'package:flutter/material.dart';

class CardContainer extends StatelessWidget {
  final String text;

  const CardContainer({super.key, required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      // Aseguramos que se adapte al ancho disponible
      width: double.infinity, 
      padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFE8DEF8), // El morado clarito de tu diseño
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min, // <-- CLAVE
        children: [
          // Si no tienes icono, ignora esto. Si tienes icono, va aquí.
          const Icon(Icons.circle, size: 10), // Ejemplo de icono
          const SizedBox(height: 4),
          
          Text(
            text,
            textAlign: TextAlign.center, // <-- Centra el texto
            maxLines: 2, // <-- Permite 2 líneas si el texto es muy largo
            overflow: TextOverflow.ellipsis, // <-- Si no cabe, pone "..." 
            style: const TextStyle(
              fontSize: 12, // <-- Letra un poco más pequeña para que quepa
              fontWeight: FontWeight.w500,
            ),
          ),
        ],
      ),
    );
  }
}
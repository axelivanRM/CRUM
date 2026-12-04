import 'package:flutter/material.dart';

import '../logo.dart';

class AppHeader extends StatelessWidget{

  final String ambulanceId;

  const AppHeader({super.key, required this.ambulanceId});

  @override

  Widget build(BuildContext context){

    return Column(

            children: [
        // 1. Usamos el widget de tu compañero
        const CrumLogo(width: 120), // Ajusta el width si lo quieres más grande o pequeño
        
        // 2. El texto del ID de la ambulancia
        Text(
          'Ambulancia $ambulanceId',
          style: const TextStyle(
            fontSize: 14,
            color: Colors.grey,
            fontWeight: FontWeight.w500,
          ),
        ),
      ],
    );
  }
}
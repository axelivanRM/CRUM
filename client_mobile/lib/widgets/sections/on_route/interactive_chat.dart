import 'package:flutter/material.dart';
import '../../ui/base_card.dart'; // Ajusta tus rutas
import '../../ui/card_container.dart'; // Asumo que este es tu componente para las cajitas

class InteractiveChat extends StatefulWidget {
  final String message;
  final int unreadMessages;

  const InteractiveChat({
    super.key, 
    required this.message, 
    required this.unreadMessages
  });

  @override
  State<InteractiveChat> createState() => _InteractiveChatState();
}

class _InteractiveChatState extends State<InteractiveChat> {
  bool _isExpanded = false; // Por defecto empieza mostrando la vista de la imagen

  @override
  Widget build(BuildContext context) {
    return BaseCard(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // 1. EL ENCABEZADO (Siempre visible)
          InkWell(
            onTap: () {
              setState(() {
                _isExpanded = !_isExpanded;
              });
            },
            child: Row(
              children: [
                Icon(
                  _isExpanded ? Icons.keyboard_arrow_down : Icons.keyboard_arrow_right, 
                  color: Colors.black87
                ), 
                const SizedBox(width: 8),

                const Text(
                  'Mensajes',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                ),
                
                const Spacer(),
                
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.red.shade700,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.notifications, color: Colors.white, size: 14),
                      const SizedBox(width: 4),
                      Text(
                        '${widget.unreadMessages} mensajes nuevos', 
                        style: const TextStyle(color: Colors.white, fontSize: 10)
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // 2. EL CONTENIDO CAMBIANTE
          const SizedBox(height: 12),
          
          if (!_isExpanded) ...[
            // === SI NO ESTÁ EXPANDIDO (Muestra todo lo de tu imagen) ===
            
            // Cuadro gris del mensaje
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.grey.shade200,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                widget.message,
                style: const TextStyle(fontSize: 13, color: Colors.black87),
              ),
            ),
            
            const SizedBox(height: 12),
            
            // Los tres botones
            Row(
              children: [
                Expanded(child: CardContainer(text: 'Enterado')),
                const SizedBox(width: 8),
                Expanded(child: CardContainer(text: 'Escribir')),
                const SizedBox(width: 8),
                Expanded(child: CardContainer(text: 'Dictar')),
              ],
            ),
            
          ] else ...[
            // === SI ESTÁ EXPANDIDO (Muestra otra cosa por ahora) ===
            const Text(
              'Aquí irá el chat completo cuando lo personalicemos',
              style: TextStyle(fontSize: 14, color: Colors.grey),
              textAlign: TextAlign.center,
            ),
          ],
        ],
      ),
    );
  }
}
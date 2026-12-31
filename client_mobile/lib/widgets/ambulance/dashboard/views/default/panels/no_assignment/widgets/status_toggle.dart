import 'package:material_ui/material_ui.dart';

import '../../../../../../../ui/base_card.dart';

class StatusToggle extends StatelessWidget{

final bool isAvailable;
final ValueChanged<bool> onChanged;


const StatusToggle({super.key, required this.isAvailable, required this.onChanged});

 @override

  Widget build(BuildContext context){
     final primaryColor = Theme.of(context).colorScheme.primary;
    return  BaseCard( 
      child:
      Row(
            children: [
              Container(
                width: 12,
                height: 12,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: isAvailable ? Colors.green.shade500 : Colors.grey.shade400,
                ),
              ),
              const SizedBox(width: 12),

              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text( isAvailable ? 'Disponible' : 'No disponible',
                      style: TextStyle(
                         fontWeight: FontWeight.w600,
                         fontSize: 16,
                         color: isAvailable ? Colors.black87 : Colors.grey.shade600,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      isAvailable ? 'Recibiendo asignaciones' : 'Fuera de servicio',
                      style: TextStyle(
                        color: Colors.grey.shade500,
                        fontSize: 12,
                      ),
                    )
                  ]
                )
              ),
              Switch(
                value:isAvailable,
                onChanged: onChanged,
                thumbColor: WidgetStateProperty.resolveWith((states) {
              if (states.contains(WidgetState.selected)) return Colors.white;
              return Colors.grey.shade400;
            }),
                trackColor: WidgetStateProperty.resolveWith((states) {
              if (states.contains(WidgetState.selected)) return primaryColor;
              return Colors.grey.shade300;
            }),
              )
            ]
          )
         );
  }

}

import 'package:material_ui/material_ui.dart';

import '../../ui/base_card.dart';

class EmergencyCard extends StatelessWidget{

   final String emergency;

   const EmergencyCard({super.key, required this.emergency});

  @override
  Widget build(BuildContext Context){
    return BaseCard(
      child: Text(
        emergency,  
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: Colors.black87
        ),
      ),
    );
  }
}
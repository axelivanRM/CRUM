import 'package:material_ui/material_ui.dart';

import '../../../../../../../ui/base_card.dart';

class PropiertiesCard extends StatelessWidget{

  final String title;
  final String value;
  final String subtitle;

  const PropiertiesCard({super.key, required this.title, required this.value, required this.subtitle});

  @override
  Widget build(BuildContext context){
    return BaseCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
         mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
           title,
           style: TextStyle(
            fontSize: 13,
            color: Colors.grey.shade600,
            fontWeight: FontWeight.w600,
           ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children:[
              Text(
                value,
                style: TextStyle(
                  fontSize: 32,
                  fontWeight: FontWeight.w900,
                  color:Colors.black, 
                ),
              ),
              Text(
                subtitle,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: Colors.black87,
                ),
              ),
            ],
          ),
        ],
      ),

    );
  }
}
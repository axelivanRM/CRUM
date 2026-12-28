import 'package:material_ui/material_ui.dart';
import '../../ui/base_card.dart';

class CardEmergency extends StatelessWidget{
  final String title;
  final String paragraph;
  const CardEmergency({super.key, required this.title, required this.paragraph});

  @override
  Widget build (BuildContext  context){
    return BaseCard(
      child:
      Column(
        children: [
          Text(
            title,
             style: TextStyle(
              fontSize: 13,
              color: Colors.grey.shade600,
              fontWeight: FontWeight.w600,
             ),
          ),
          Text(
            paragraph,
            textAlign: TextAlign.justify,
            style: TextStyle(
              fontSize: 16,
              height: 1.5,
               color: Colors.black87
            ),
          ),
        ],
      ),
    );
  }
}
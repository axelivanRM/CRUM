import 'package:material_ui/material_ui.dart';

class ButtonSend extends StatelessWidget{

  final VoidCallback onPressed;

  const ButtonSend ({super.key, required this.onPressed});

  @override
  Widget build(BuildContext context){
    return Container(
      width: 50,
      height: 50,
      decoration: BoxDecoration(
        color:const Color(0xFF6750A4),
        shape: BoxShape.circle,
      ),
      child: IconButton(
        icon: const Icon(
          Icons.send, 
          color: Colors.white,
          size: 20,
        ),
        onPressed: onPressed,
        padding: EdgeInsets.zero, // icono centrado 
      ),
    );
  } 
}
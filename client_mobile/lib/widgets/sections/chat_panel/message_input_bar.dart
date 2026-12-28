import 'package:material_ui/material_ui.dart';
import '../../sections/chat_panel/button_send.dart';

class MessageInputBar extends StatelessWidget{

  final TextEditingController controller;
  final VoidCallback onSend;

  const MessageInputBar({
    super.key, 
    required this.controller, 
    required this.onSend,
  });

  @override
  Widget build(BuildContext context){
    
    return Container(
       padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 4.0),
       decoration: BoxDecoration(
        color: Colors.grey.shade100,
        borderRadius: BorderRadius.circular(30),
        border: Border.all(color: Colors.grey.shade300),
       ),
       child: Row(
        children: [
          Expanded(
            child: TextField(
              controller: controller,
              decoration: const InputDecoration(
                hintText: 'Escribe un mensaje...',
                hintStyle: TextStyle(color: Colors.grey, fontSize: 14),
                border: InputBorder.none,
                isDense:true, 
              ),
              onSubmitted: (_) => onSend(),
            ),
          ),
          IconButton(
             icon: const Icon(Icons.mic, color: Colors.black87, size: 24),
             onPressed: () {
              // Lógica para dictar por voz (la agregaremos después)
              print('Dictar presionado');
             },
             padding: EdgeInsets.zero,
             constraints: const BoxConstraints(),
          ),

          const SizedBox(width: 8),
          ButtonSend(onPressed: onSend)
        ],
       ),
    );
  } 
}
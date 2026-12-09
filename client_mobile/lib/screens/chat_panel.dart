import 'package:flutter/material.dart';
import '../services/sockets/socket_service.dart';
import 'package:provider/provider.dart';
import '../providers/ambulance_provider.dart';
import '../widgets/sections/chat_panel/message_container.dart';
import '../widgets/sections/chat_panel/message_input_bar.dart';


class ChatPanel extends StatefulWidget{

  const ChatPanel({super.key});
  @override
  State<ChatPanel> createState() => _ChatPanelState();

}

class _ChatPanelState extends State<ChatPanel>{  
  final bool expanded = false;
  //using the socket to send message
  final SocketService _socketService = SocketService();
  //listen message en the input bar
  final TextEditingController _textController = TextEditingController();
  // storing local message  in a list
   final List<Map<String, dynamic>> _messages = [];

     @override
  void initState() {
    super.initState();
      final provider = Provider.of<AmbulanceProvider>(context, listen: false);
     provider.setEmergency({
    'idOperator': 0, // ID del operador de prueba
    'emergencyId': 'test-123', // ID de prueba
  });
  //quitar esta linea despues de la prueba
    _socketService.connect(ambulanceId: 400, provider: provider);
    // listening the socket message
    _socketService.chatStream.listen((newMessage) {
      if (mounted) {
        setState(() {
          //save the message in the list
          _messages.add(newMessage);
        });
      }
    });
  }

    //function to sent message of the bar
    void _send() {
    final text = _textController.text.trim();
    if (text.isEmpty) return;

    final provider = Provider.of<AmbulanceProvider>(context, listen: false);
    _socketService.sendMessage(provider: provider, message: text);
    _textController.clear();
  }

 @override
  Widget build(BuildContext context){
    return Scaffold(
      appBar: AppBar(title: const Text('Prueba de Chat')),
      body: Column(
        children: [
          // 1. El área de mensajes
          Expanded(
            child: _messages.isEmpty
                ? const Center(child: Text('Envía un mensaje para empezar'))
                : ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: _messages.length,
                    itemBuilder: (context, index) {
                      final msg = _messages[index];
                      final role = msg['senderRole'] == 'AMBULANCE';
                      
                      return Align(
                        alignment: role ? Alignment.centerRight : Alignment.centerLeft,
                        child: MessageContainer(
                          text: msg['message'] ?? '',
                          color: role ? const Color(0xFFE8DEF8) : Colors.white,
                        ),
                      );
                    },
                  ),
          ),
          
          // 2. La barra de escribir
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: MessageInputBar(
              controller: _textController,
              onSend: _send,
            ),
          ),
        ],
      ),
    );
  }

  }

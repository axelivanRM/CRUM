import 'package:provider/provider.dart';
import 'package:socket_io_client/socket_io_client.dart' as IO;
import '../../providers/ambulance_provider.dart';
import 'dart:async';

class SocketService{

    // --- SINGLETON ---
  static final SocketService _instance = SocketService._internal();
  factory SocketService() => _instance;
  SocketService._internal();

  // strem to listen de message
  final _chatStreamController = StreamController<Map<String, dynamic>>.broadcast();
  Stream<Map<String, dynamic>> get chatStream => _chatStreamController.stream;

// Uses 'late' because the socket isn't created yet, assuring Dart it will be initialized before use.
  late IO.Socket socket;

   final String serverUrl = 'http://192.168.0.30:3000';
    AmbulanceProvider? _provider;

   void connect({required int ambulanceId, required AmbulanceProvider provider }){
    _provider = provider;
    socket = IO.io(
      serverUrl,
      IO.OptionBuilder()
      .setTransports(['websocket'])
      .setAuth({
        'id': ambulanceId,
        'role': 'AMBULANCE',
        'test': true
      })
      .build()
    );

    socket.onConnect((_){
    print('🟢 ¡CONECTADO AL SOCKET! ID: $ambulanceId');

  });

    socket.on('notificationAssignment', (emergency){
      _provider?.setEmergency(emergency);
      print('emergency_socket: ${emergency}');
    });

    socket.on('chat:receiveAmbulance', (message) {
      print('💬 Mensaje recibido del operador: $message');
       _chatStreamController.add(message as Map<String, dynamic>);
      });

      socket.onDisconnect((_) {

      print('🔴 Socket desconectado');
    });

    socket.onConnectError((data) {
      print('❌ Error de conexión: $data');
    });
   }

  void responseAssignment({required int ambulanceId, required bool response}) {
    final payload = {
      'id': ambulanceId,
      'response': response,
    };
    print('📤 Enviando respuesta al backend: $payload');
    socket.emit('ambulance:response', payload);
  }

   void alertOperator({required AmbulanceProvider provider, required String action}) {
    // Validación

    final Map<String, dynamic> payload = {
      'idOperator': provider.emergency!['idOperator'],
      'emergencyId': provider.emergency!['emergencyId'],
      'action': action, 
    };

    print('📤 Enviando alerta al backend: $payload');
    socket.emit('alert:operator', payload);
  }

  void sendMessage({required AmbulanceProvider provider, required String message}){

      if (provider.emergency == null) {
      print('⚠️ Error: No hay emergencia activa para enviar el mensaje.');
      return;
    }

     final Map<String, dynamic> messagePayload = {
      'emergencyId': provider.emergency!['emergencyId'],
      'recipient': provider.emergency!['idOperator'],
      "senderId":provider.ambulanceData?.ambulanceId ?? 400,
      "senderRole": "AMBULANCE",
      "message": message,
      "timestamp": DateTime.now().toIso8601String()
    };
    socket.emit('chat:sendAmbulance', messagePayload);
  }


     void disconnect() {
    socket.disconnect();
  }
}

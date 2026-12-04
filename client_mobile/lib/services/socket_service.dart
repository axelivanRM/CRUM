import 'package:socket_io_client/socket_io_client.dart' as IO;

class SocketService{

// Uses 'late' because the socket isn't created yet, assuring Dart it will be initialized before use.
  late IO.Socket socket;

   final String serverUrl = 'http://192.168.0.30:3000';

   void connect({required int ambulanceId}){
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

      socket.onDisconnect((_) {

      print('🔴 Socket desconectado');
    });

    socket.onConnectError((data) {
      print('❌ Error de conexión: $data');
    });
   }

     void desconectar() {
    socket.disconnect();
  }



}
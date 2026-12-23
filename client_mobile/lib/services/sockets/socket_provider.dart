import 'package:flutter/material.dart';

import 'package:crum_mobile/services/sockets/socket.dart';

class SocketProvider extends ChangeNotifier {
  SocketService? _socket;

  SocketService? get socket => _socket;

  void connect() {
    _socket?.socket.dispose();

    _socket = SocketService();
    _socket!.socket.connect();

    debugPrint('SOCKEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEET');

    notifyListeners();
  }

  void disconnect() {
    _socket?.socket.dispose();
    _socket = null;

    notifyListeners();
  }

  @override
  void dispose() {
    _socket?.socket.dispose();
    super.dispose();
  }
}

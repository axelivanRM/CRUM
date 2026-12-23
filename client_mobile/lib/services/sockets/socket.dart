import 'package:socket_io_client/socket_io_client.dart' as IO;
import 'package:crum_mobile/config/config.dart';
import 'package:crum_mobile/services/auth/session.dart';

class SocketService {
  late final IO.Socket socket;

  SocketService() {
    socket = IO.io(
      Config.apiUrl,
      IO.OptionBuilder()
          .setTransports(['websocket'])
          .setExtraHeaders({'Cookie': 'token=${Session.token}'})
          .disableAutoConnect()
          .build(),
    );
  }
}

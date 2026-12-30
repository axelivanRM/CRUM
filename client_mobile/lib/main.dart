import 'package:material_ui/material_ui.dart';
import 'package:crum_mobile/screens/login_screen.dart';
import 'package:crum_mobile/services/auth/session.dart';
import 'package:crum_mobile/screens/ambulance_screen.dart';

void main() async{
  WidgetsFlutterBinding.ensureInitialized();
  await Session.loadSession();
  runApp(const MainApp());
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(debugShowCheckedModeBanner: false,
    home: Session.isAuthenticated
    ? const AmbulanceScreen() : const LoginScreen());
  }
}

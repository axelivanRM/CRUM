import 'package:flutter/material.dart';
// Importa el provider
import 'theme/app_theme.dart';
import 'package:crum_mobile/screens/login.dart';
import './screens/manager_emergency.dart';
import 'package:provider/provider.dart';
import './providers/ambulance_provider.dart'; 
import './screens/chat_panel.dart';

void main() {
  runApp(
    ChangeNotifierProvider( // <-- Envolvemos toda la app
      create: (context) => AmbulanceProvider(),
      child: const MainApp(),
    ),
  );
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: AppTheme.light,
      //home: Scaffold(body: Center(child: Text('Hello World!'))),
      //home: RequestExample(), // Ejemplo de solicitud HTTP,
      home: //LoginScreen(
        //onLogin: (email, password) async {
          // conectar con el servicio de autenticación.
        //},
     // ),

     const ManagerEmergency(), 
    );
  }
}

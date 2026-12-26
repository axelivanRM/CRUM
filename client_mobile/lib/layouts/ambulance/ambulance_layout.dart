import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

// Providers
import 'package:crum_mobile/services/sockets/socket_provider.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';

//location
import 'package:crum_mobile/widgets/ui/location/location_guard.dart';

class AmbulanceLayout extends StatelessWidget {
  final Widget child;

  const AmbulanceLayout({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => SocketProvider()),
        ChangeNotifierProvider(create: (_) => AmbulanceDataProvider()),
      ],
      child: LocationGuard(
        child: Container(child: child),
      ),
    );
  }
}

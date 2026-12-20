import 'package:material_ui/material_ui.dart';
import 'package:provider/provider.dart';

import '../providers/ambulance_provider.dart';
import '../widgets/ui/header.dart';
import '../widgets/sections/on_route/emergency_state.dart';
import '../widgets/ui/draggable_panel.dart';
import '../widgets/sections/on_route/interactive_chat.dart';
import '../services/sockets/socket_service.dart';

class OnRoute extends StatelessWidget {
  const OnRoute({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<AmbulanceProvider>(context);
    final SocketService _socketService = SocketService();

    if (!provider.isOnRoute) {
      return const Scaffold(
        body: Center(child: Text('No hay ninguna ruta activa')),
      );
    }

    return Scaffold(
      backgroundColor: const Color(0xFFF7F7F7),
      body: Stack(
        children: [
          // ==========================================
          // 1. EL FONDO (Mapa y Header)
          // ==========================================
          Positioned.fill(
            child: Column(
              children: [
                const SizedBox(height: 16),
                const Header(subtitle: ''),
                const SizedBox(height: 16),
                Expanded(
                  child: Container(
                    margin: const EdgeInsets.symmetric(horizontal: 16),
                    decoration: BoxDecoration(
                      color: Colors.grey.shade300,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: const Center(child: Text('El mapa irá aquí pronto')),
                  ),
                ),
                // Este espacio es para que el slider no tape el mapa por completo
                const SizedBox(height: 250),
              ],
            ),
          ),

          // ==========================================
          // 2. EL SLIDER (Anclado abajo con Positioned)
          // ==========================================
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: SafeArea(
              top: false, // Solo nos importa el área de abajo
              child: SliderCard(
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    mainAxisSize: MainAxisSize.min, // <-- ¡VITAL!
                    children: [
                      EmergencyState(
                        title: 'En trayecto',
                        value: '4:32',
                        subtitle: '',
                      ),
                      const SizedBox(height: 12),
                      InteractiveChat(unreadMessages: 2),
                      const SizedBox(height: 12),
                      SizedBox(
                        width: double.infinity,
                        height: 50,
                        child: ElevatedButton(
                          onPressed: () {
                            final currentProvider =
                                Provider.of<AmbulanceProvider>(
                                  context,
                                  listen: false,
                                );
                            _socketService.alertOperator(
                              provider: currentProvider,
                              action: 'ARRIVED',
                            );

                            // Lógica de finalizar
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF6750A4),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(16),
                            ),
                          ),
                          child: const Text(
                            'Llegué',
                            style: TextStyle(
                              fontSize: 16,
                              color: Colors.white,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

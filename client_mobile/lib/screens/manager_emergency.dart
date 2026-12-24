import 'package:material_ui/material_ui.dart';

import '../widgets/ui/header/header.dart';
import '../widgets/sections/manager_emergency/propierties_card.dart';
import '../widgets/sections/manager_emergency/status_toggle.dart';
import '../services/api/client.dart';
import '../models/ambulance_model.dart';
import '../providers/ambulance_provider.dart';

import 'package:provider/provider.dart';

import '../services/ambulance_traquer.dart';
import '../services/sockets/socket_service.dart';
import '../widgets/sections/manager_emergency/card_emergency.dart';
import '../widgets/sections/manager_emergency/button_decide.dart';
import '../screens/on_route.dart';

class ManagerEmergency extends StatefulWidget {
  const ManagerEmergency({super.key});
  @override
  State<ManagerEmergency> createState() => _StateManagerEmergency();
}

class _StateManagerEmergency extends State<ManagerEmergency> {
  @override
  Widget build(BuildContext context) {
    // TODO: implement build
    throw UnimplementedError();
  }
  /*
  bool _isAvailable = true;
  final ApiService _apiService = ApiService();
  AmbulanceModel? _ambulanceData;
  final TrackerAmbulance _tracker = TrackerAmbulance();
  final SocketService _socketService = SocketService();

  @override
  void initState() {
    super.initState();
    _sendSocket();
  }

  Future<void> _sendSocket() async {
    print('⏳ [ManagerEmergency] Iniciando petición a la base de datos...');

    // 1. Hacemos la petición (Asegúrate de usar el ID correcto)
    final data = await _apiService.getAmbulanceData(400);

    if (!mounted) return; // Buena práctica por si el usuario sale rápido

    if (data != null) {
      // 2. IMPRIMIMOS EN CONSOLA LO QUE LLEGÓ
      print('✅ [ManagerEmergency] ¡Datos recuperados con éxito!');
      print('ID: ${data.ambulanceId}');
      print('Placa: ${data.licensePlate}');
      print('Tipo: ${data.ambulanceType}');
      print('Base: ${data.operationalBase}');
      print('Estado: ${data.status}');

      // 3. GUARDAMOS EN EL PROVIDER GLOBAL
      // listen: false es porque estamos en una función, no en el build.
      final provider = Provider.of<AmbulanceProvider>(context, listen: false);
      provider.setAmbulanceData(data);
      print('💾 [ManagerEmergency] Datos guardados en el Provider global.');
      _tracker.start(provider, data.ambulanceId);
    } else {
      print('❌ [ManagerEmergency] Error: No se recuperaron datos de la BD.');
    }
  }

  Widget build(BuildContext context) {
    final provider = Provider.of<AmbulanceProvider>(context);
    final emergency = provider.emergency;
    final hasEmergency = emergency != null;

    return Scaffold(
      backgroundColor: const Color(0xFFF7F7F7),
      body: SafeArea(
        child: Column(
          children: [
            const SizedBox(height: 16), // Espacio arriba
            const AppHeader(ambulanceId: 'yue67tw'),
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
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                children: [
                  if (hasEmergency) ...[
                    CardEmergency(
                      title: 'Nueva Emergencia',
                      paragraph: emergency['description'],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: ButtonDecide(
                            text: 'Aceptar',
                            backgroundColor: Colors.blue,
                            onPressed: () {
                              _socketService.responseAssignment(
                                ambulanceId:
                                    provider.ambulanceData!.ambulanceId,
                                response: true,
                              );
                              provider.setResponse(true);

                              provider.acceptEmergency();

                              print('manager_emergency: ${provider.emergency}');

                              Navigator.push(
                                context,
                                MaterialPageRoute(
                                  builder: (context) => const OnRoute(),
                                ),
                              );
                            },
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: ButtonDecide(
                            text: 'Rechazar',
                            backgroundColor: Colors.white,
                            textColor: Colors.blue,
                            onPressed: () {
                              _socketService.responseAssignment(
                                ambulanceId:
                                    provider.ambulanceData!.ambulanceId,
                                response: false,
                              );
                              provider.setResponse(false);

                              provider.clearEmergency();
                            },
                          ),
                        ),
                      ],
                    ),
                  ] else ...[
                    StatusToggle(
                      isAvailable: provider.isReceivingAssignments,
                      onChanged: (newValue) {
                        provider.toggleAvailability(newValue);
                      },
                    ),
                    const SizedBox(height: 12),

                    Row(
                      children: [
                        Expanded(
                          child: PropiertiesCard(
                            title: 'Hoy',
                            value: '12',
                            subtitle: 'Emergencias atendidas',
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: PropiertiesCard(
                            title: 'Tiempo promedio',
                            value: '8:12',
                            subtitle: 'Minutos',
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
  */
}

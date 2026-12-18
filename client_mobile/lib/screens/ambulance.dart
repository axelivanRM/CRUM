import 'package:material_ui/material_ui.dart';

// Models
import '../models/ambulance.dart';

// Services
import '../services/assignment_service.dart';

// Widgets
import '../widgets/ambulance/header/ambulance_header.dart';
import '../widgets/ambulance/map/map.dart';
import '../widgets/ambulance/slider/slider.dart';

class AmbulanceScreen extends StatefulWidget {
  const AmbulanceScreen({super.key});

  @override
  State<AmbulanceScreen> createState() => _AmbulanceScreenState();
}

class _AmbulanceScreenState extends State<AmbulanceScreen> {
  // ---------------- SERVICES ----------------

  final _assignmentService = AssignmentService();

  // ---------------- API DATA ----------------

  late Future<Ambulance> _ambulanceFuture;

  // ---------------- STATE ----------------

  // ---------------- API ----------------

  @override
  void initState() {
    super.initState();

    _loadAmbulanceData();
  }

  void _loadAmbulanceData() {
    _ambulanceFuture = _assignmentService.getAmbulanceData();
  }

  Future<void> _refreshData() async {
    setState(() {
      _loadAmbulanceData();
    });

    await _ambulanceFuture;
  }

  String _formatTime(DateTime? date) {
    if (date == null) return '--:--';

    final localDate = date.toLocal();

    final hour = localDate.hour.toString().padLeft(2, '0');
    final minute = localDate.minute.toString().padLeft(2, '0');

    return '$hour:$minute';
  }

  // ---------------- DISPLAY DATA ----------------

  String _getStatus(String status) {
    switch (status) {
      case 'EN_ROUTE':
        return 'En trayecto';

      case 'IN_SERVICE':
        return 'En servicio';

      default:
        return status;
    }
  }

  String _getActionLabel(String status) {
    switch (status) {
      case 'EN_ROUTE':
        return 'Llegué';

      case 'IN_SERVICE':
        return 'Solicitar traslado';

      default:
        return 'Actualizar estado';
    }
  }

  // ---------------- ACTIONS ----------------

  void _sendMessage(String content) {
    // TODO: Conectar con el servicio de mensajería.
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Mensaje pendiente de enviar: $content')),
    );
  }

  void _handleAction() {
    // TODO: Conectar con el endpoint correspondiente.
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Acción pendiente de conectar con el backend.'),
      ),
    );
  }

  // ---------------- BUILD ----------------

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFE9E8E5),

      body: Column(
        children: [
          // Encabezado
          const AmbulanceHeader(),

          // Contenido según la respuesta de la API
          Expanded(
            child: FutureBuilder<Ambulance>(
              future: _ambulanceFuture,

              builder: (context, snapshot) {
                // 1. Cargando
                if (snapshot.connectionState == ConnectionState.waiting) {
                  return const Center(
                    child: CircularProgressIndicator(color: Color(0xFF6246A5)),
                  );
                }

                // 2. Error
                if (snapshot.hasError) {
                  return Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(
                            Icons.error_outline,
                            color: Colors.red,
                            size: 45,
                          ),

                          const SizedBox(height: 12),

                          const Text(
                            'No se pudieron obtener los datos.',
                            textAlign: TextAlign.center,
                            style: TextStyle(fontWeight: FontWeight.w600),
                          ),

                          const SizedBox(height: 8),

                          Text(
                            snapshot.error.toString(),
                            textAlign: TextAlign.center,
                            style: const TextStyle(
                              color: Colors.grey,
                              fontSize: 12,
                            ),
                          ),

                          const SizedBox(height: 16),

                          ElevatedButton(
                            onPressed: () {
                              setState(() {
                                _loadAmbulanceData();
                              });
                            },
                            child: const Text('Reintentar'),
                          ),
                        ],
                      ),
                    ),
                  );
                }

                // 3. Sin información
                if (!snapshot.hasData) {
                  return const Center(
                    child: Text('No hay información disponible.'),
                  );
                }

                // 4. Datos recibidos
                final ambulance = snapshot.data!;

                final messages = ambulance.messages;

                return Stack(
                  children: [
                    // Mapa
                    const Positioned.fill(child: MapPlaceholder()),

                    // Panel deslizable
                    DraggableScrollableSheet(
                      initialChildSize: 0.49,
                      minChildSize: 0.39,
                      maxChildSize: 0.91,
                      snap: true,
                      snapSizes: const [0.49, 0.91],

                      builder: (context, scrollController) {
                        return RefreshIndicator(
                          onRefresh: _refreshData,

                          child: AmbulancePanel(
                            scrollController: scrollController,

                            status: _getStatus(ambulance.status),

                            messages: messages,

                            actionLabel: _getActionLabel(ambulance.status),

                            onSendMessage: _sendMessage,

                            onActionPressed: _handleAction,
                          ),
                        );
                      },
                    ),
                  ],
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

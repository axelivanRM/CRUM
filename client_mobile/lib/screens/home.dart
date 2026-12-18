import 'package:crum_mobile/models/emergency.dart';
import 'package:crum_mobile/models/message.dart';
import 'package:material_ui/material_ui.dart';

import '../models/ambulance.dart';
import '../services/assignment_service.dart';
import '../services/session_service.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  // Services
  final _assignmentService = AssignmentService();

  // API data
  late Future<Ambulance> _ambulanceFuture;

  // ---------------- LIFECYCLE ----------------

  @override
  void initState() {
    super.initState();
    _loadAmbulanceData();
  }

  // ---------------- API ----------------

  void _loadAmbulanceData() {
    _ambulanceFuture = _assignmentService.getAmbulanceData();
  }

  Future<void> _refreshData() async {
    setState(() {
      _loadAmbulanceData();
    });

    await _ambulanceFuture;
  }

  // ---------------- UI ----------------

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mi ambulancia'), centerTitle: true),
      body: FutureBuilder<Ambulance>(
        future: _ambulanceFuture,
        builder: (context, snapshot) {
          // Loading
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }

          // Error
          if (snapshot.hasError) {
            return _buildError(snapshot.error.toString());
          }

          // Empty response
          if (!snapshot.hasData) {
            return _buildError('No hay información disponible.');
          }

          // Successful response
          return _buildContent(snapshot.data!);
        },
      ),
    );
  }

  // ---------------- CONTENT ----------------

  Widget _buildContent(Ambulance ambulance) {
    return RefreshIndicator(
      onRefresh: _refreshData,
      child: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          // User information
          _buildUserCard(),

          const SizedBox(height: 24),

          // Ambulance information
          _buildSectionTitle('Información de ambulancia'),

          _buildInfoCard([
            _buildInfoTile(
              'ID de ambulancia',
              ambulance.id.toString(),
              Icons.local_shipping_outlined,
            ),

            _buildInfoTile('Estado', ambulance.status, Icons.info_outline),

            _buildInfoTile(
              'Asignación',
              _formatDate(ambulance.assignedAt),
              Icons.calendar_today_outlined,
            ),
          ]),

          const SizedBox(height: 24),

          // Active emergency
          _buildSectionTitle('Emergencia activa'),

          if (ambulance.emergency != null)
            _buildEmergencyCard(ambulance.emergency!)
          else
            _buildEmptyCard('No hay una emergencia asignada.'),

          const SizedBox(height: 24),

          // Messages
          _buildSectionTitle('Mensajes'),

          if (ambulance.messages.isNotEmpty)
            ...ambulance.messages.map(_buildMessageCard)
          else
            _buildEmptyCard('No hay mensajes disponibles.'),

          const SizedBox(height: 24),

          // Session information
          _buildSectionTitle('Usuario autenticado'),

          _buildInfoCard([
            _buildInfoTile(
              'Usuario',
              SessionService.user?.username ?? '-',
              Icons.person_outline,
            ),

            _buildInfoTile(
              'Rol',
              SessionService.user?.role ?? '-',
              Icons.badge_outlined,
            ),
          ]),

          const SizedBox(height: 24),
        ],
      ),
    );
  }

  // ---------------- USER ----------------

  Widget _buildUserCard() {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            const CircleAvatar(radius: 35, child: Icon(Icons.person, size: 38)),

            const SizedBox(height: 12),

            Text(
              SessionService.user?.username ?? 'Usuario',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),

            const SizedBox(height: 6),

            Text(
              SessionService.user?.role ?? 'Sin rol',
              style: const TextStyle(color: Colors.grey),
            ),
          ],
        ),
      ),
    );
  }

  // ---------------- EMERGENCY ----------------

  Widget _buildEmergencyCard(Emergency emergency) {
    return _buildInfoCard([
      _buildInfoTile(
        'Operador',
        emergency.operatorId.toString(),
        Icons.support_agent,
      ),

      _buildInfoTile('Prioridad', emergency.emergencyType, Icons.priority_high),

      _buildInfoTile('Estado', emergency.status, Icons.emergency_outlined),

      _buildInfoTile(
        'Descripción',
        emergency.description,
        Icons.description_outlined,
      ),

      _buildInfoTile(
        'Latitud',
        emergency.latitude.toString(),
        Icons.location_on_outlined,
      ),

      _buildInfoTile(
        'Longitud',
        emergency.longitude.toString(),
        Icons.location_on_outlined,
      ),
    ]);
  }

  // ---------------- MESSAGES ----------------

  Widget _buildMessageCard(Message message) {
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(child: Icon(Icons.message_outlined)),

        title: Text(message.content),

        subtitle: Text(
          'Emisor: ${message.senderId} · '
          'Estado: ${message.status}',
        ),

        trailing: message.readAt != null
            ? const Icon(Icons.done_all, color: Colors.green)
            : const Icon(Icons.done),
      ),
    );
  }

  // ---------------- COMPONENTS ----------------

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Text(
        title,
        style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
      ),
    );
  }

  Widget _buildInfoCard(List<Widget> children) {
    return Card(child: Column(children: children));
  }

  Widget _buildInfoTile(String title, String value, IconData icon) {
    return ListTile(
      leading: Icon(icon),
      title: Text(title),
      subtitle: Text(value),
    );
  }

  Widget _buildEmptyCard(String message) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Center(child: Text(message, textAlign: TextAlign.center)),
      ),
    );
  }

  // ---------------- FORMATTING ----------------

  String _formatDate(DateTime? date) {
    if (date == null) {
      return 'Sin asignación';
    }

    final localDate = date.toLocal();

    return '${localDate.day.toString().padLeft(2, '0')}/'
        '${localDate.month.toString().padLeft(2, '0')}/'
        '${localDate.year} '
        '${localDate.hour.toString().padLeft(2, '0')}:'
        '${localDate.minute.toString().padLeft(2, '0')}';
  }

  // ---------------- ERROR ----------------

  Widget _buildError(String error) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off_outlined, size: 48, color: Colors.grey),

            const SizedBox(height: 16),

            const Text(
              'No fue posible obtener los datos de la ambulancia.',
              textAlign: TextAlign.center,
            ),

            const SizedBox(height: 8),

            Text(
              error,
              textAlign: TextAlign.center,
              style: const TextStyle(color: Colors.grey),
            ),

            const SizedBox(height: 20),

            ElevatedButton.icon(
              onPressed: () {
                setState(_loadAmbulanceData);
              },
              icon: const Icon(Icons.refresh),
              label: const Text('Reintentar'),
            ),
          ],
        ),
      ),
    );
  }
}

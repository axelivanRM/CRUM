import 'package:material_ui/material_ui.dart';

import 'package:crum_mobile/services/session_service.dart';
import 'package:crum_mobile/screens/login.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final user = SessionService.user;

    return Scaffold(
      appBar: AppBar(title: const Text('Mi perfil'), centerTitle: true),
      body: user == null
          ? const Center(
              child: Text('No hay información de usuario disponible.'),
            )
          : _buildProfile(context, user),
    );
  }

  Widget _buildProfile(BuildContext context, Map<String, dynamic> user) {
    final theme = Theme.of(context);

    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Avatar
            _buildAvatar(),

            const SizedBox(height: 20),

            // Username
            Text(
              user['username']?.toString() ?? 'Sin usuario',
              textAlign: TextAlign.center,
              style: theme.textTheme.titleLarge?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),

            const SizedBox(height: 8),

            // Role
            Center(
              child: Chip(label: Text(user['role']?.toString() ?? 'Sin rol')),
            ),

            const SizedBox(height: 36),

            // User information
            _buildSectionTitle('Información de usuario'),

            const SizedBox(height: 12),

            _buildInfoTile(
              icon: Icons.badge_outlined,
              title: 'ID de usuario',
              value: user['id']?.toString() ?? '-',
            ),

            _buildInfoTile(
              icon: Icons.person_outline,
              title: 'Nombre de usuario',
              value: user['username']?.toString() ?? '-',
            ),

            _buildInfoTile(
              icon: Icons.work_outline,
              title: 'Rol',
              value: user['role']?.toString() ?? '-',
            ),

            const SizedBox(height: 28),

            // Session information
            _buildSectionTitle('Información de sesión'),

            const SizedBox(height: 12),

            _buildInfoTile(
              icon: Icons.access_time,
              title: 'Expiración',
              value: _formatExpiration(SessionService.expiresAt),
            ),

            _buildInfoTile(
              icon: Icons.verified_user_outlined,
              title: 'Estado',
              value: SessionService.isAuthenticated
                  ? 'Autenticado'
                  : 'Sesión expirada',
            ),

            const SizedBox(height: 36),

            // Logout button
            ElevatedButton.icon(
              onPressed: () => _logout(context),
              icon: const Icon(Icons.logout),
              label: const Text('Cerrar sesión'),
              style: ElevatedButton.styleFrom(
                padding: const EdgeInsets.symmetric(vertical: 16),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAvatar() {
    return CircleAvatar(radius: 48, child: Icon(Icons.person, size: 52));
  }

  Widget _buildSectionTitle(String title) {
    return Text(
      title,
      style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
    );
  }

  Widget _buildInfoTile({
    required IconData icon,
    required String title,
    required String value,
  }) {
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: Icon(icon),
        title: Text(title),
        subtitle: Text(value),
      ),
    );
  }

  String _formatExpiration(DateTime? date) {
    if (date == null) return 'No disponible';

    final localDate = date.toLocal();

    return '${localDate.day.toString().padLeft(2, '0')}/'
        '${localDate.month.toString().padLeft(2, '0')}/'
        '${localDate.year} '
        '${localDate.hour.toString().padLeft(2, '0')}:'
        '${localDate.minute.toString().padLeft(2, '0')}';
  }

  void _logout(BuildContext context) {
    SessionService.clearSession();

    Navigator.of(context).pushAndRemoveUntil(
      MaterialPageRoute(builder: (context) => const LoginScreen()),
      (route) => false,
    );
  }
}

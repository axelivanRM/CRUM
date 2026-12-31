import 'package:crum_mobile/screens/login_screen.dart';
import 'package:crum_mobile/services/auth/auth.dart';
import 'package:material_ui/material_ui.dart';
import 'package:crum_mobile/providers/ambulance/data_provider.dart';
import 'package:provider/provider.dart';

class LogoutButton extends StatelessWidget {
  const LogoutButton({super.key});

  @override
  Widget build(BuildContext context) {
    final primary = Theme.of(context).colorScheme.primary;

    return OutlinedButton.icon(
      onPressed: () async {
        final provider = context.read<AmbulanceDataProvider>();

        if(provider.ambulanceData.activeAssignment !=null){
          await showDialog(
            context: context,
            builder: (ctx) => AlertDialog(
              title: const Text('No puedes cerrar sesión'),
              content: const Text(
                'Tienes una asignación activa. Termínala antes de cerrar sesión.',
              ),
              actions: [
                TextButton(
                  onPressed: () => Navigator.of(ctx).pop(),
                  child: const Text('Entendido'),
                ),
              ],
            ),
          );
          return;
        }

        final confirm = await showDialog<bool>(
          context: context,
          builder: (ctx) => AlertDialog(
            title: const Text('Cerrar sesión'),
            content: const Text('¿Seguro que quieres salir?'),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(ctx).pop(false),
                child: const Text('Cancelar'),
              ),
              TextButton(
                onPressed: () => Navigator.of(ctx).pop(true),
                child: const Text('Salir'),
              ),
            ],
          ),
        );

        if (confirm != true) return;

        Auth().logout();

        if (!context.mounted) return;
        Navigator.of(context).pushAndRemoveUntil(
          MaterialPageRoute(builder: (_) => const LoginScreen()),
          (route) => false,
        );
      },

      icon: Icon(Icons.logout, size: 18, color: primary),
      label: Text('Salir', style: TextStyle(color: primary)),
      style: OutlinedButton.styleFrom(
        side: BorderSide(color: Theme.of(context).colorScheme.outlineVariant),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        minimumSize: Size.zero,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
    );
  }
}
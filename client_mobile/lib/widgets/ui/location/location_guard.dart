import 'package:material_ui/material_ui.dart';
import 'package:provider/provider.dart';
import 'dart:async'; 
import 'package:geolocator/geolocator.dart';

// service
import 'package:crum_mobile/services/location/location_permission_service.dart';

//provider
import 'package:crum_mobile/providers/ambulance/data_provider.dart';



class LocationGuard extends StatefulWidget {
  final Widget child;
  const LocationGuard({super.key, required this.child});

  @override
  State<LocationGuard> createState() => _LocationGuardState();
}

class _LocationGuardState extends State<LocationGuard> {

  StreamSubscription<ServiceStatus>? _serviceStatusSubscription;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      print('🟡 [LocationGuard] postFrameCallback → verificación inicial');
      _requestLocationPermission();
    });

     print('🟡 [LocationGuard] suscribiendo a getServiceStatusStream...');
     _serviceStatusSubscription =
      Geolocator.getServiceStatusStream().listen(
        (status){
          print('🟡 [LocationGuard] serviceStatus cambió a: $status');
          _handleServiceStatusChange(status);
        },
        onError: (error){
          print('🔴 [LocationGuard] Stream ERROR: $error');
        }
      );
  }

  @override
  void dispose() {
    print('🟡 [LocationGuard] dispose → cancelando suscripción');
    _serviceStatusSubscription?.cancel();
    super.dispose();
  }

  void _handleServiceStatusChange(ServiceStatus status){
    if(!mounted) return;
    
    if(status == ServiceStatus.disabled){
      print('🟡 [LocationGuard] GPS apagado → denied inmediato');
      context.read<AmbulanceDataProvider>().setLocationPermissionStatus(
            LocationPermissionStatus.denied,
          );
    }else if(status == ServiceStatus.enabled){
      print('🟡 [LocationGuard] GPS encendido → re-verificar permiso');
      _requestLocationPermission();
    }
  }
  
    Future<void> _requestLocationPermission() async {
  try {
    final granted =
        await LocationPermissionService.ensureLocationPermission(context);
        print('🟡 [LocationGuard] Resultado: granted=$granted');
    if (!mounted) return;

    if(granted){
      print('🟡 [LocationGuard] Permiso OK → obteniendo posición...');
      await context.read<AmbulanceDataProvider>().getPosition();
      print('🟡 [LocationGuard] getPosition terminó');
      print('🟡 [LocationGuard] Permiso concedido');
      context.read<AmbulanceDataProvider>().setLocationPermissionStatus(LocationPermissionStatus.granted);
    }else{
        context.read<AmbulanceDataProvider>().setLocationPermissionStatus(LocationPermissionStatus.denied);   
        print('🟡 [LocationGuard] Permiso denegado');  
    }
  } catch (e, st) {
    print('🔴 [LocationGuard] ERROR: $e');
    print(st);
  }
}

  @override
  Widget build(BuildContext context){
    return(
      Consumer<AmbulanceDataProvider>(
        builder: (context, provider , _){
          print('🟡 [LocationGuard] build con status=${provider.locationPermissionStatus}');
          if(provider.locationPermissionStatus == LocationPermissionStatus.unknown){
            return const Scaffold(
              body: Center(child: CircularProgressIndicator()),
            );
          }

          if(!provider.hasLocationPermission){
            return const _LocationRequiredView();
          }

          return widget.child;
        },
      )
    );
  }
}

class _LocationRequiredView extends StatelessWidget {
  const _LocationRequiredView();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.location_off, size: 64, color: Colors.red),
                const SizedBox(height: 16),
                const Text(
                  'Ubicación requerida',
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 12),
                const Text(
                  'Para recibir asignaciones y reportar tu posición, activa la ubicación del dispositivo y concede el permiso a la aplicación.',
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 28),
                Column(
  children: [
    ElevatedButton.icon(
  onPressed: () => Geolocator.openLocationSettings(),
  icon: const Icon(Icons.location_on),
  label: const Text('Activar GPS'),
),
const SizedBox(height: 8),
TextButton.icon(
  onPressed: () => Geolocator.openAppSettings(),
  icon: const Icon(Icons.settings),
  label: const Text('Permisos de la app'),
),
  ],
)
              ],
            ),
          ),
        ),
      ),
    );
  }
}
import 'package:flutter/widgets.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';

class GoogleMapView extends StatefulWidget {
  const GoogleMapView({super.key});

  @override
  State<GoogleMapView> createState() => _GoogleMapViewState();
}

class _GoogleMapViewState extends State<GoogleMapView> {
  GoogleMapController? mapController;

  static const LatLng initialPosition = LatLng(19.4845, -99.1480);

  @override
  Widget build(BuildContext context) {
    return GoogleMap(
      initialCameraPosition: const CameraPosition(
        target: initialPosition,
        zoom: 15,
      ),
      onMapCreated: (controller) {
        mapController = controller;
      },
      markers: {
        const Marker(
          markerId: MarkerId('ambulance'),
          position: initialPosition,
          infoWindow: InfoWindow(
            title: 'Ambulancia',
            snippet: 'Ubicación actual',
          ),
        ),
      },
      zoomControlsEnabled: false,
      mapToolbarEnabled: false,
      myLocationButtonEnabled: false,
    );
  }
}

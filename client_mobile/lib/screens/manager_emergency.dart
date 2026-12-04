import 'package:flutter/material.dart';

import '../widgets/ui/app_header.dart';
import '../widgets/sections/manager_emergency/propierties_card.dart';
import '../widgets/sections/manager_emergency/status_toggle.dart';

class ManagerEmergency extends StatefulWidget{
const ManagerEmergency({super.key});
@override
State<ManagerEmergency> createState() => _StateManagerEmergency();
}

class _StateManagerEmergency extends State<ManagerEmergency>{

bool _isAvailable = true;
@override
  Widget build(BuildContext context){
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
                child: const Center(
                  child: Text('El mapa irá aquí pronto'),
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                children: [
                  StatusToggle(
                  isAvailable: _isAvailable, 
                  onChanged: (newValue){
                    setState((){_isAvailable = newValue; });
                    },
                  ),
            const SizedBox(height: 12),
            
            Row(
              children:[
                Expanded(
                  child: PropiertiesCard(
                    title: 'Hoy', 
                    value: '12', 
                    subtitle: 'Emergencias atendidas'
                    ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: PropiertiesCard(
                    title: 'Tiempo promedio', value: '8:12', subtitle: 'Minutos'
                    ),
                ),
              ],
            ),
            ],
              ),
            ),
          ],
        ),
      ),
      
    );
  }



}
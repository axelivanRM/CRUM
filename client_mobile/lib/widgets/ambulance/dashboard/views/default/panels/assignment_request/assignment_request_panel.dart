import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';

import 'package:crum_mobile/theme/app_theme.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/assignment_request/widgets/countdown_card.dart';
import 'package:crum_mobile/widgets/ambulance/dashboard/views/default/panels/assignment_request/widgets/description_card.dart';
import 'package:crum_mobile/widgets/ui/buttons/dual_slide_button.dart';
import 'package:crum_mobile/widgets/ui/panels/panel.dart';

class AssignmentRequestPanel extends StatefulWidget {
  const AssignmentRequestPanel({super.key});

  @override
  State<AssignmentRequestPanel> createState() => _AssignmentRequestPanelState();
}

class _AssignmentRequestPanelState extends State<AssignmentRequestPanel> {
  final AudioPlayer _audioPlayer = AudioPlayer();

  @override
  void initState() {
    super.initState();
    _startAlert();
  }

  Future<void> _startAlert() async {
    try {
      await _audioPlayer.setAsset('assets/audio/assignment_alert.wav');

      await _audioPlayer.setLoopMode(LoopMode.one);

      await _audioPlayer.play();
    } catch (e) {
      debugPrint('Error reproduciendo alerta: $e');
    }
  }

  Future<void> _stopAlert() async {
    await _audioPlayer.stop();
  }

  @override
  void dispose() {
    _audioPlayer.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Panel(
      disableFullSnap: true,
      children: [
        CountdownCard(seconds: 20),

        DescriptionCard(
          description: 'Paciente masculino de 45 años, presenta dolor torácico intenso y dificultad para respirar. Se requiere atención médica inmediata.',
        ),

        DualSlideButton(
          leftLabel: 'Rechazar',
          rightLabel: 'Aceptar',
          leftColor: AppTheme.decline,
          rightColor: AppTheme.success,

          onLeftConfirmed: (reset) async {
            await _stopAlert();

            debugPrint('Rechazar confirmed');
            reset();
          },

          onRightConfirmed: (reset) async {
            await _stopAlert();

            debugPrint('Aceptar confirmed');
            reset();
          },
        ),
      ],
    );
  }
}

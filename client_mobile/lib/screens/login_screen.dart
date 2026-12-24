import 'package:crum_mobile/screens/ambulance_screen.dart';
import 'package:crum_mobile/services/sockets/socket_provider.dart';
import 'package:material_ui/material_ui.dart';

import 'package:crum_mobile/services/auth/auth.dart';
import 'package:crum_mobile/validators/login_validator.dart';

import 'package:crum_mobile/widgets/button.dart';
import 'package:crum_mobile/widgets/ui/header/logo.dart';
import 'package:crum_mobile/widgets/text_field.dart';
import 'package:crum_mobile/widgets/login_background.dart';
import 'package:provider/provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  // Services
  final _auth = Auth();

  // Form controllers
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  // State
  bool _isLoading = false;

  // ---------------- LIFECYCLE ----------------

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  // ---------------- AUTHENTICATION ----------------

  Future<void> _handleLogin() async {
    FocusScope.of(context).unfocus();

    // Check if the form is valid and not already loading
    if (_isLoading || !_formKey.currentState!.validate()) {
      return;
    }

    // Set loading state to true
    setState(() => _isLoading = true);

    try {
      await _auth.login(_emailController.text.trim(), _passwordController.text);

      // Navigate to the home screen if the widget is still mounted
      if (!mounted) return;

      _navigateToHome();
    } catch (error) {
      if (!mounted) return;

      _showError(error);
    } finally {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  // ---------------- NAVIGATION ----------------

  void _navigateToHome() {
    // Navigate to the Home screen and replace the current route to prevent going back to the login screen.
    Navigator.of(context).pushReplacement(
      MaterialPageRoute(builder: (_) => const AmbulanceScreen()),
    );
  }

  // ---------------- FEEDBACK ----------------

  void _showError(Object error) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(error.toString().replaceFirst('Exception: ', '')),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  // ---------------- UI ----------------

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      resizeToAvoidBottomInset: false,
      body: Stack(children: [_buildBackground(), _buildForm()]),
    );
  }

  // Background
  Widget _buildBackground() {
    return const Positioned(
      child: LoginBackground(
        height: 235,
        fit: BoxFit.cover,
        alignment: Alignment.bottomCenter,
      ),
    );
  }

  // Login form
  Widget _buildForm() {
    return SafeArea(
      child: LayoutBuilder(
        builder: (context, constraints) {
          return SingleChildScrollView(
            keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
            padding: EdgeInsets.fromLTRB(
              19,
              20,
              19,
              constraints.maxHeight * 0.30,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const CrumLogo(),

                SizedBox(height: constraints.maxHeight * 0.14),

                _buildTitle(),

                const SizedBox(height: 43),

                _buildLoginFields(),
              ],
            ),
          );
        },
      ),
    );
  }

  // Title
  Widget _buildTitle() {
    return Text(
      'Iniciar sesión',
      textAlign: TextAlign.center,
      style: Theme.of(context).textTheme.headlineMedium?.copyWith(
        fontSize: 36,
        fontWeight: FontWeight.w700,
        letterSpacing: -0.8,
      ),
    );
  }

  // Input fields and button
  Widget _buildLoginFields() {
    return Form(
      key: _formKey,
      child: Column(
        children: [
          CrumTextField(
            controller: _emailController,
            hintText: 'Correo electrónico',
            prefixIcon: Icons.mail_outline,
            keyboardType: TextInputType.emailAddress,
            validator: LoginValidator.email,
          ),

          const SizedBox(height: 18),

          CrumTextField(
            controller: _passwordController,
            hintText: 'Contraseña',
            prefixIcon: Icons.lock_outline,
            obscureText: true,
            textInputAction: TextInputAction.done,
            validator: LoginValidator.password,
          ),

          const SizedBox(height: 44),

          CrumButton(
            text: 'Iniciar sesión',
            onPressed: _handleLogin,
            isLoading: _isLoading,
          ),
        ],
      ),
    );
  }
}

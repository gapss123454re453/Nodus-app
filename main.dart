import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'core/state/nodus_app_state.dart';
import 'features/auth/presentation/forgot_password_screen.dart';
import 'features/operations/presentation/nodus_shell.dart';
import 'models/app_models.dart';
import 'screens/absent_customer_screen.dart';
import 'screens/collection_point_screen.dart';
import 'screens/dashboard_screen.dart';
import 'screens/delivery_detail_screen.dart';
import 'screens/delivery_list_screen.dart';
import 'screens/history_screen.dart';
import 'screens/login_screen.dart';
import 'screens/map_route_screen.dart';
import 'screens/package_registration_screen.dart';
import 'screens/profile_screen.dart';
import 'screens/proof_of_delivery_screen.dart';
import 'screens/qr_validation_screen.dart';
import 'screens/register_screen.dart';
import 'screens/splash_screen.dart';
import 'services/firebase_service.dart';
import 'theme/app_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await FirebaseService.initialize();
  runApp(const NodusApp());
}

class NodusApp extends StatelessWidget {
  const NodusApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => NodusAppState(),
      child: Consumer<NodusAppState>(
        builder: (context, state, _) {
          return MaterialApp(
            title: 'Nodus',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.light,
            darkTheme: AppTheme.dark,
            themeMode: state.darkMode ? ThemeMode.dark : ThemeMode.light,
            initialRoute: SplashScreen.route,
            routes: {
              SplashScreen.route: (_) => const SplashScreen(),
              LoginScreen.route: (_) => const LoginScreen(),
              RegisterScreen.route: (_) => const RegisterScreen(),
              ForgotPasswordScreen.route: (_) => const ForgotPasswordScreen(),
              NodusShell.route: (_) => const NodusShell(),
              DashboardScreen.route: (_) => const NodusShell(),
              DeliveryListScreen.route: (_) => const DeliveryListScreen(),
              MapRouteScreen.route: (_) => const MapRouteScreen(),
              PackageRegistrationScreen.route: (_) =>
                  const PackageRegistrationScreen(),
              HistoryScreen.route: (_) => const HistoryScreen(),
              ProfileScreen.route: (_) => const ProfileScreen(),
            },
            onGenerateRoute: (settings) {
              final args = settings.arguments;
              if (settings.name == DeliveryDetailScreen.route &&
                  args is Entrega) {
                return MaterialPageRoute(
                  builder: (_) => DeliveryDetailScreen(entrega: args),
                );
              }
              if (settings.name == AbsentCustomerScreen.route &&
                  args is Entrega) {
                return MaterialPageRoute(
                  builder: (_) => AbsentCustomerScreen(entrega: args),
                );
              }
              if (settings.name == CollectionPointScreen.route &&
                  args is Entrega) {
                return MaterialPageRoute(
                  builder: (_) => CollectionPointScreen(entrega: args),
                );
              }
              if (settings.name == QrValidationScreen.route &&
                  args is Entrega) {
                return MaterialPageRoute(
                  builder: (_) => QrValidationScreen(entrega: args),
                );
              }
              if (settings.name == ProofOfDeliveryScreen.route &&
                  args is ProofOfDeliveryArgs) {
                return MaterialPageRoute(
                  builder: (_) => ProofOfDeliveryScreen(
                    entrega: args.entrega,
                    pontoColeta: args.pontoColeta,
                  ),
                );
              }
              return null;
            },
          );
        },
      ),
    );
  }
}

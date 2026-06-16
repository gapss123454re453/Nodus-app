# Nodus

Aplicativo Flutter/Dart para logistica de ultima milha. O MVP ajuda o entregador a resolver falhas quando o cliente esta ausente, sugerindo pontos de coleta proximos e registrando validacao por codigo/QR.

## Funcionalidades do MVP

- Splash, login, cadastro e logout.
- Login integrado ao Firebase Authentication quando configurado.
- Recuperacao de senha por e-mail via Firebase Authentication.
- Dashboard com entregas do dia, pacotes pendentes, concluidos e pontos sugeridos.
- Lista de entregas, detalhe do pacote, historico e perfil.
- Tela de mapa/rota com placeholder visual preparado para Google Maps ou Mapbox.
- Fluxo de cliente ausente com sugestao de pontos de coleta.
- Escolha do ponto de coleta e geracao de codigo de validacao.
- Atualizacao de status em tempo real via Firestore quando Firebase estiver configurado.
- Modo mockado automatico quando Firebase ainda nao estiver configurado.

## Status de entrega

- Pendente
- Em rota
- Ponto de coleta
- Entregue
- Falha
- Devolvido

## Estrutura

```text
lib/
  core/
  features/
  shared/
  models/
  screens/
  services/
  theme/
  widgets/
```

Servicos principais:

- `FirebaseService`: inicializacao segura do Firebase.
- `AuthService`: login, cadastro, logout e recuperacao de senha com fallback mockado.
- `FirestoreService`: streams em tempo real e atualizacoes de status.
- `MockDataService`: dados locais para apresentacao academica.
- `NodusAppState`: estado global com Provider para shell operacional, dark mode e modo offline simulado.

## Evolucao profissional

A analise tecnica completa, proposta de arquitetura, MER/DER, backlog, APIs, roadmap, seguranca e escalabilidade estao em:

```text
docs/EVOLUCAO_PROFISSIONAL_NODUS.md
```

Esta versao adiciona uma shell operacional com bottom navigation, mapa fullscreen, painel deslizante, dashboards por perfil, dark mode e componentes reutilizaveis.

## PostgreSQL

O projeto agora tambem possui uma base para PostgreSQL/PostGIS com API Node.js:

```text
database/schema.sql
database/seed.sql
backend/
```

O passo a passo esta em:

```text
docs/POSTGRESQL_SETUP.md
```

Arquitetura recomendada:

```text
Flutter -> API Node.js/JWT -> PostgreSQL/PostGIS
```

## Collections Firestore

O projeto esta preparado para estas collections:

- `usuarios`
- `entregadores`
- `clientes`
- `enderecos_clientes`
- `pacotes`
- `entregas`
- `rotas`
- `rota_paradas`
- `pontos_coleta`
- `validacoes_qr_code`
- `notificacoes`

As classes correspondentes estao em `lib/models/app_models.dart`.

## Configurar Firebase

1. Crie um projeto no Firebase Console.
2. Ative Authentication com provedor e-mail/senha.
3. Em Authentication, confira o template de e-mail de redefinicao de senha.
4. Crie um banco Cloud Firestore.
5. Opcionalmente ative Firebase Storage para fotos/comprovantes.
6. Instale o FlutterFire CLI:

```bash
dart pub global activate flutterfire_cli
```

7. Configure o app:

```bash
flutterfire configure
```

8. No Android, confirme que `android/app/google-services.json` foi gerado.

Com Firebase configurado:

- `Entrar` usa `signInWithEmailAndPassword`.
- `Cadastrar` usa `createUserWithEmailAndPassword`.
- `Esqueci minha senha` usa `sendPasswordResetEmail`.

Nesta versao de apresentacao, o Firebase fica ativo para login, cadastro e recuperacao de senha. As entregas, pacotes, clientes, pontos de coleta e mapa usam dados mockados locais para nao depender de regras ou collections do Firestore durante a demonstracao.

## Rodar

```bash
flutter pub get
flutter run
```

## Gerar APK

```bash
flutter build apk --release
```

O APK sera gerado em:

```text
build/app/outputs/flutter-apk/app-release.apk
```

## Proximos passos sugeridos

- Trocar o placeholder do mapa por `google_maps_flutter` ou Mapbox.
- Calcular proximidade real dos pontos de coleta com geolocalizacao.
- Adicionar upload de foto/comprovante no Firebase Storage.
- Criar regras de seguranca do Firestore por perfil de usuario.
- Implementar leitura real de QR Code com camera.

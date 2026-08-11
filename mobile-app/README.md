# 📱 École Haïtienne IA — Application Mobile (React Native + Expo)

Application mobile native pour Android et iPhone. Réutilise la même API que la plateforme web.

## 🚀 Installation

### Prérequis
- [Node.js 20+](https://nodejs.org)
- [Expo CLI](https://docs.expo.dev/getting-started/installation/)

### Démarrage

```bash
cd mobile-app

# Installer les dépendances
npm install

# Démarrer Expo
npx expo start

# Puis :
# - Appuyez sur 'a' pour lancer sur Android (émulateur ou appareil)
# - Appuyez sur 'i' pour lancer sur iOS (nécessite macOS + Xcode)
# - Scannez le QR code avec l'app Expo Go sur votre téléphone
```

## 🔌 Configuration de l'API

Modifiez `src/api/index.ts` :

```typescript
export const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000'  // Android emulator
  : 'https://votre-api.vercel.app'  // Production
```

- **Android emulator** : `http://10.0.2.2:3000` (redirige vers localhost de la machine hôte)
- **iOS simulator** : `http://localhost:3000`
- **Appareil physique** : `http://VOTRE_IP:3000` (ex: `http://192.168.1.10:3000`)

## 📦 Build pour production (EAS Build)

```bash
# Installer EAS CLI
npm install -g eas-cli

# Login
eas login

# Configurer
eas build:configure

# Build Android
eas build --platform android

# Build iOS
eas build --platform ios
```

## 📲 Publication sur les stores

### Google Play Store
1. Build AAB : `eas build --platform android --profile production`
2. Téléchargez le `.aab`
3. Uploadez sur [Google Play Console](https://play.google.com/console)

### Apple App Store
1. Build : `eas build --platform ios --profile production`
2. `eas submit -p ios`
3. Nécessite un compte Apple Developer ($99/an)

## 🎯 Fonctionnalités

- ✅ Authentification (login/register)
- ✅ Dashboard élève avec progression
- ✅ Navigateur de cours (filtres niveau/matière)
- ✅ Lecteur de leçons
- ✅ Chat avec professeur IA (7 matières)
- ✅ **Synthèse vocale** : écouter les réponses du prof IA (expo-speech)
- ✅ Liste d'examens
- ✅ Prise d'examen interactif
- ✅ Académie de Philosophie (dissertation + IA)
- ✅ Gestion de profil

## 🔊 IA Vocale

L'app mobile utilise `expo-speech` pour la synthèse vocale :
- Écoute des réponses du professeur IA
- Lecture des cours à voix haute
- Idéal pour les élèves qui apprennent mieux en écoutant

Pour la reconnaissance vocale (STT) sur mobile, utilisez `@react-native-voice/voice` ou `expo-speech-recognition` (à installer séparément).

## 🎨 Thème

Couleurs principales :
- Primary : `#059669` (vert haïtien)
- Accent : `#10b981`
- Background : `#ffffff`

## 📂 Structure du projet

```
mobile-app/
├── src/
│   ├── api/           # Client API
│   ├── store/         # Zustand state
│   ├── screens/       # 8 écrans
│   ├── components/    # Composants partagés
│   └── assets/        # Images
├── App.tsx            # Entry point
├── app.json           # Expo config
├── package.json
└── tsconfig.json
```

## 🔄 Synchronisation avec le web

L'app mobile et le site web partagent la même API :
- Même base de données
- Même authentification
- Comptes uniques (utilisez vos identifiants web)
- Données synchronisées en temps réel

## 📞 Support

Pour toute question sur l'app mobile :
- Voir le code source : `mobile-app/`
- Documentation Expo : https://docs.expo.dev
- Issues : ouvrir un ticket sur le repo

---

© 2026 École Haïtienne IA

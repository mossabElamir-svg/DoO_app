# DoO — Family Healthcare Monitoring Ecosystem

A cross-platform (iOS + Android) React Native / Expo app for families to monitor
patients remotely: vitals, medication compliance, emergency SOS, and a
patient-supervisor linking system (QR code + numeric code).

**DoO does not diagnose or treat patients.** It is a monitoring and
communication tool, not a medical device.

## What's included (MVP scaffold)

- Email/password auth (Firebase Auth) with role selection: Patient / Supervisor / Both
- Family Dashboard with live-style status indicators (green/amber/red)
- Patient profile: vitals, medication compliance %, emergency contacts
- Patient-Supervisor linking via QR code or numeric code, with patient approval step
- Emergency SOS screen: triggers a phone call, supervisor notification, and location share
- Notifications center
- Design tokens (`src/constants/theme.js`) matched to the in-chat preview

## What's stubbed / TODO (clearly marked in code with `// TODO`)

- Real-time Firestore listeners for vitals/status (currently mock data in `HomeDashboardScreen.js`)
- Cloud Function to fan out push notifications (FCM/APNS) when an `emergencyEvents` or
  `connectionRequests` doc is created
- Phone/OTP auth flow (needs Firebase's reCAPTCHA verifier component for React Native)
- Medication scheduling/reminders screen + local notification scheduling (`expo-notifications`)
- Manual vital-signs entry form
- Compliance dashboard charts
- Settings screen, accessibility (large text / high contrast) toggle wiring

## Setup

1. **Install dependencies**
   ```bash
   cd doo-app
   npm install
   ```

2. **Create a Firebase project**
   - Go to https://console.firebase.google.com → Create project
   - Add a Web app, copy the config object
   - Paste it into `src/services/firebase.js` (replace the placeholder `firebaseConfig`)
   - Enable **Authentication → Email/Password** (and Phone, if you want OTP later)
   - Enable **Firestore** (start in test mode for development)

3. **Run the app**
   ```bash
   npx expo start
   ```
   - Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code
     with the **Expo Go** app on your phone for the fastest way to test on a
     real device.

4. **Firestore security rules** — before going beyond local testing, lock down
   test-mode rules so users can only read/write their own data and the data of
   patients who've approved them as a supervisor. This is required before any
   real patient data touches the database (HIPAA/GDPR-readiness depends on it).

## Project structure

```
App.js                          entry point
src/
  constants/theme.js            colors, spacing, radius — single source of truth
  context/AuthContext.js        current user + profile, app-wide
  navigation/RootNavigator.js   auth stack vs. app stack
  services/
    firebase.js                 Firebase init
    authService.js              register/login/logout/profile fetch
    connectionService.js        QR + numeric code patient-supervisor linking
  screens/
    LoginScreen.js
    RegisterScreen.js           includes role picker (Patient/Supervisor/Both)
    HomeDashboardScreen.js      Family Dashboard
    PatientProfileScreen.js
    ConnectScreen.js            QR code / numeric code toggle
    SOSScreen.js                emergency call + notify + location
    NotificationsScreen.js
  components/
    StatusRing.js               pulsing status indicator (signature UI element)
```

## Next milestones (suggested order)

1. Wire `HomeDashboardScreen` to real Firestore data instead of mocks
2. Build the medication scheduling screen + local reminder notifications
3. Add manual vital-signs entry form (writes to a `vitals` subcollection per patient)
4. Set up a Firebase Cloud Function for push notifications on emergency events
   and missed medications
5. Add the Compliance Dashboard with charts (suggest `react-native-svg` based
   charting or `victory-native`)
6. Write Firestore security rules
7. Build app icon + splash screen assets, configure EAS Build for APK/AAB and IPA

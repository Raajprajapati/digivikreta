# Service Booking App

## Steps to run the project
1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm start
   ```
3. **Run on device/emulator**:
   - Scan the QR code with the **Expo Go** app (Android) or Camera app (iOS).
   - Press `a` to run on Android Emulator.

## Libraries used
- **Core**: React Native (Expo SDK 52), TypeScript
- **Navigation**: React Navigation (Stack & Bottom Tabs)
- **Storage**: `@react-native-async-storage/async-storage`
- **UI Components**: `@react-native-community/datetimepicker`, `@expo/vector-icons` (for datetime picker and icons)
- **Utilities**: `uuid` (for unique IDs), `react-native-get-random-values`

## Assumptions made
- **Authentication**: No real backend authentication. Login accepts any valid email format and a password of at least 6 characters.
- **Data Persistence**: All bookings are stored locally on the device using AsyncStorage. Data will persist across app restarts but will be lost if the app is uninstalled or storage is cleared.
- **Mock Data**: The list of services is hardcoded in the application.

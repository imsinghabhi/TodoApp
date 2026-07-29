# 📸 TodoGram - Instagram-Themed Todo Manager App

A modern, high-performance **Instagram-themed Todo Manager application** built using **React Native CLI (TypeScript)** (No Expo). Featuring Instagram's clean white aesthetic, gradient buttons, rounded cards, persistent Firebase Email/Password authentication, and offline-first local data persistence with `AsyncStorage`.

---

## ✨ Features

- **📸 Instagram UI Aesthetic**: Clean white theme (`#FFFFFF`), Instagram gradient action buttons, rounded inputs & cards, bottom tab navigation with active gradient indicators.
- **🔐 Firebase Authentication**: Email & Password sign-up and log-in powered by `@react-native-firebase/auth` with persistent user sessions.
- **💾 Local Persistence (`AsyncStorage`)**: Per-user scoped storage (`@todo_lists_{userId}` & `@todo_items_{userId}`) for instant offline access and full offline persistence after app restarts.
- **🎯 Todo Lists CRUD**: Create, edit, favorite, filter, search, and delete custom Todo Lists with custom colors and icons.
- **✅ Task Items CRUD**: Manage individual tasks inside lists with priority levels (`Low`, `Medium`, `High`), smooth completion checkmarks, and bulk clear operations.
- **📊 Instagram Story Stats Bar**: Visual top story circles showcasing active lists count, completed tasks, pending items, and total completion percentage.
- **👤 Profile & Settings**: Instagram-styled profile view displaying user stats, verified Firebase session badge, data reset, and logout options.
- **🛡️ Protected Navigation**: State-driven navigation stack switching seamlessly between Auth Stack (Login/SignUp) and Main Tab Navigation.
- **📱 Responsive & Animated**: Smooth loading overlays, empty states, and modal confirmation dialogs for safe deletions.

---

## 🏗️ Project Architecture

```
TodoApp/
├── src/
│   ├── components/
│   │   ├── common/             # Reusable UI (GradientButton, IGInput, Icon, ConfirmDialog, LoadingOverlay, EmptyState)
│   │   ├── instagram/          # Instagram UI (IGHeader, IGStatsBar)
│   │   └── todo/               # Todo Components (TodoListCard, TodoItemRow, AddListModal, AddItemModal)
│   ├── constants/              # theme.ts (Colors, Gradients, Typography), storageKeys.ts
│   ├── context/                # AuthContext.tsx, TodoContext.tsx
│   ├── navigation/             # RootNavigator, AuthNavigator, MainTabNavigator, types.ts
│   ├── screens/
│   │   ├── auth/               # SplashScreen, LoginScreen, SignUpScreen
│   │   └── main/               # HomeScreen, TodoDetailsScreen, ProfileScreen
│   ├── services/               # firebaseAuthService.ts, storageService.ts
│   ├── types/                  # auth.types.ts, todo.types.ts, navigation.types.ts
│   └── utils/                  # validators.ts, dateUtils.ts
├── android/                    # Native Android project files & google-services.json
├── App.tsx                     # Main App entry wrapping Providers & Navigation
├── package.json
└── README.md
```

---

## 🚀 Setup & Run Instructions

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: `>= 22.11.0`
- **JDK**: JDK 17
- **Android Studio**: Android SDK (Target API 36) & Android Emulator or physical device with USB debugging enabled.

### 1. Clone & Install Dependencies

```bash
git clone <repository-url>
cd TodoApp
npm install
```

### 2. Firebase Configuration

Firebase Authentication is configured via `@react-native-firebase/app` and `@react-native-firebase/auth`.

- Make sure `google-services.json` is placed inside `android/app/google-services.json`.
- Ensure Email/Password Authentication provider is enabled in your Firebase Console under **Authentication > Sign-in method**.

### 3. Run on Android

Start Metro Bundler and launch the app on Android:

```bash
npm run android
```

Or start the Metro bundler manually:

```bash
npm start
```

---

## 🧪 Testing & Type Checking

To run TypeScript type checks:

```bash
npx tsc --noEmit
```

To run ESLint:

```bash
npm run lint
```

---

## 🔒 Session Management & Privacy

- Authentication token and state are handled natively by Firebase SDK.
- User data is saved in device local memory (`AsyncStorage`) under keys tied directly to the logged-in Firebase User UID. Switching accounts dynamically loads that specific user's saved lists and tasks.

---

## 📄 License

This project is created for demonstration and educational purposes. Inspired by Instagram's design system.

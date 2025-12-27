# React Native Product App

A professional React Native mobile application demonstrating clean architecture, proper state management, and mobile-first design patterns.

## Features

### Core Functionality
- **List Screen**: Displays posts from JSONPlaceholder API using FlatList
- **Detail Screen**: Shows detailed information about selected posts
- **State Management**: Context API for global state management
- **Navigation**: React Navigation with Stack Navigator
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Clear loading indicators
- **Empty States**: User-friendly empty state messages

### Optional Enhancements (Bonus)
- ✅ **Search/Filter**: Real-time search functionality
- ✅ **Pull-to-Refresh**: Refresh data by pulling down
- ✅ **Performance Optimizations**: Optimized FlatList with proper rendering strategies

## Project Structure

```
react-native-product-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── LoadingState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── EmptyState.tsx
│   │   ├── PostItem.tsx
│   │   └── SearchBar.tsx
│   ├── context/             # State management
│   │   └── AppContext.tsx
│   ├── navigation/          # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── screens/             # Screen components
│   │   ├── ListScreen.tsx
│   │   └── DetailScreen.tsx
│   ├── services/            # API services
│   │   └── api.ts
│   └── types/               # TypeScript types
│       └── index.ts
├── App.tsx                  # Root component
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

## Technical Stack

- **React Native**: 0.72.6
- **Expo**: ~49.0.0
- **TypeScript**: ^5.1.3
- **React Navigation**: ^6.1.9
- **Context API**: Built-in React state management

## Architecture Highlights

### Clean Architecture
- Separation of concerns (components, services, context)
- Type-safe with TypeScript
- Reusable components
- Centralized state management

### Performance Optimizations
- FlatList optimizations:
  - `removeClippedSubviews={true}`
  - `maxToRenderPerBatch={10}`
  - `updateCellsBatchingPeriod={50}`
  - `initialNumToRender={10}`
  - `windowSize={10}`
- Memoized filtered posts list
- Efficient re-renders

### Error Handling
- Network error handling
- Graceful degradation
- Retry mechanisms
- User-friendly error messages

### UX Best Practices
- Loading states
- Empty states
- Error states with retry
- Pull-to-refresh
- Search functionality
- Smooth navigation transitions
- Safe area handling

## API

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) API:
- Posts endpoint: `/posts`
- Users endpoint: `/users/{id}`
- Post details: `/posts/{id}`

## License

This project is created for educational purposes.


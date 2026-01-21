import React from 'react';
import { AppProvider } from './src/context/AppContext';
import { MainScreen } from './src/screens/MainScreen';

export default function App() {
  return (
    <AppProvider>
      <MainScreen />
    </AppProvider>
  );
}

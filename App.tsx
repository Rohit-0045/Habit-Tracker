import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TabNavigator from './src/navigation/TabNavigator';
import { HabitsProvider } from './src/context/HabitsContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HabitsProvider>
          <TabNavigator />
        </HabitsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

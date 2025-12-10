import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Screens
import NotesScreen from './screens/NotesScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import UserSettings from './screens/UserSettings';

// Enable native screens for performance (optional but recommended)
import { enableScreens } from 'react-native-screens';
enableScreens();

// Tab navigation param list
export type RootTabParamList = {
  Notes: undefined;
  Favorites: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: true,        // show titles on top
          tabBarLabelStyle: { fontSize: 12 },
        }}
      >
        <Tab.Screen
          name="Notes"
          component={NotesScreen}
          options={{ title: 'My Notes' }}
        />

        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{ title: 'Favorites' }}
        />

        <Tab.Screen
          name="Settings"
          component={UserSettings}
          options={{ title: 'Settings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;

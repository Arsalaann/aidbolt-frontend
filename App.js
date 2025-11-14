import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { LocationsProvider } from './context/LocationsContext';



import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import AddRequest from './screens/AddRequest';
import Welcome from './screens/Welcome';
import ShareScreen from './screens/ShareScreen';
import SavedBolts from './screens/SavedBolts';


const Stack = createNativeStackNavigator();

function AppContent() {
  const { themeMode } = useContext(ThemeContext);
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Onboarding');
  //AsyncStorage.removeItem('hasSeenOnboarding'); // --- IGNORE ---

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const seen = await AsyncStorage.getItem('hasSeenOnboarding');
        setInitialRoute(seen === 'true' ? 'Welcome' : 'Onboarding');
      } catch (e) {
        console.log('Error reading onboarding status:', e);
      } finally {
        setIsLoading(false);
      }
    };
    checkOnboardingStatus();
  }, []);

  if (isLoading) return null;

  return (
    <>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <NavigationContainer theme={themeMode === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Onboarding" component={OnboardingWrapper} />
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="AddRequest" component={AddRequest} />
          <Stack.Screen name="ShareScreen" component={ShareScreen} />
          <Stack.Screen name="SavedBolts" component={SavedBolts} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

function OnboardingWrapper({ navigation }) {
  const handleDone = async () => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    } catch (e) {
      console.log('Error saving onboarding flag:', e);
    }
  };

  return <Onboarding onDone={handleDone} />;
}

export default function App() {
  return (
    <LocationsProvider>
      <ThemeProvider>
        <LanguageProvider>
          <SafeAreaProvider>
            <AppContent />
          </SafeAreaProvider>
        </LanguageProvider>
      </ThemeProvider>
    </LocationsProvider>
  );
}

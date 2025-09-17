import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { ThemeProvider, useTheme } from '../store/themeContext';
import ThemeToggleButton from '../components/ThemeToggleButton';

function RootLayoutInner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: isDark ? '#121212' : '#fff' },
        headerTintColor: isDark ? '#fff' : 'teal',
        headerRight: () => <ThemeToggleButton />,
      }}
    >
      {/* 👇 Override title for the Home screen */}
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="places" options={{ title: 'Places List' }} />
      <Stack.Screen name="places/[id]" options={{ title: 'Place Details' }} />
      <Stack.Screen name="favorites" options={{ title: 'Favorites' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <RootLayoutInner />
      </ThemeProvider>
    </Provider>
  );
}

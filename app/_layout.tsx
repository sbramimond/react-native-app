import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
    anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/* <Stack>
        <Stack.Screen name="index" options={{ headerShown: false, title: "首页", }} />
      </Stack> */}
      <Tabs>
        <Tabs.Screen name="index" 
          options={{
            headerShown: false,
            title: '首页',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
            ),
          }}
        
         />
        <Tabs.Screen name="about"
          options={{
            title: '关于',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24}/>
            ),
          }}

         />
         <Tabs.Screen name="news"
          options={{
            title: '资讯',
            tabBarIcon: ({ color, focused }) => (
              <Entypo name={focused ? 'radio' : 'newspaper-variant'} color={color} size={24}/>
            ),
          }}

         />
      </Tabs>
      
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
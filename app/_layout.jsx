import { useEffect, useState } from 'react';
import { Stack, Tabs } from 'expo-router';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: true,
        headerTitleAlign: 'center',
        headerStyle: {
          backgroundColor: '#0f766e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
        tabBarActiveTintColor: '#0f766e',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: 'Namaz Nearby',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="prayer-times"
        options={{
          title: 'Prayer Times',
          headerTitle: 'Today\'s Prayer Times',
          tabBarLabel: 'Prayer Times',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="mosque" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="masjids"
        options={{
          title: 'Masjids',
          headerTitle: 'Nearby Masjids',
          tabBarLabel: 'Masjids',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="location" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="qibla"
        options={{
          title: 'Qibla',
          headerTitle: 'Qibla Direction',
          tabBarLabel: 'Qibla',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="quran"
        options={{
          title: 'Quran',
          headerTitle: 'Holy Quran',
          tabBarLabel: 'Quran',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="book-open" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerTitle: 'Settings',
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />

      {/* Stack screens (not shown in tabs) */}
      <Tabs.Screen
        name="masjid/[id]"
        options={{
          href: null,
          headerShown: true,
          headerTitle: 'Masjid Details',
        }}
      />
    </Tabs>
  );
}

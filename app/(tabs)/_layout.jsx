import { Tabs, useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const size = 24;
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent', borderRadius: 50 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarButton: HapticTab,

          // 🔥 Rend le tab bar VRAIMENT transparent
          tabBarStyle: {
            position: 'absolute',
            backgroundColor: 'rgba(0, 0, 0, 1)',
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            borderRadius: 50,
            paddingBottom: 6,
            paddingTop: 6,
            margin: 32,
            height: 70,
          },

          // 🔥 Aucun fond noir créé automatiquement
          tabBarBackground: () => (
            <View style={StyleSheet.absoluteFill}>
              {/* Gradient ultra léger pour le style */}
              <LinearGradient
                colors={
                  colorScheme === 'dark'
                    ? ['rgba(20,20,20,0.25)', 'rgba(69, 65, 65, 0.63)']
                    : ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.15)']
                }
                style={[StyleSheet.absoluteFill, {
                  borderRadius: 50,
                }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />

              <View
                style={[
                  StyleSheet.absoluteFillObject,
                  {
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor:
                      colorScheme === 'dark'
                        ? 'rgba(255, 255, 255, 0.14)'
                        : 'rgba(0, 0, 0, 0.65)',
                  },
                ]}
              />
            </View>
          ),

          tabBarActiveTintColor:
            Colors[colorScheme === 'dark' ? 'navDark' : 'navLight'].tint,
          tabBarInactiveTintColor: '#999',

          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '500',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Accueil',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="home-filled" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="explore"
          options={{
            title: 'Services',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="explore" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="register"
          options={{
            title: 'Connexion',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="fingerprint" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="search"
          options={{
            title: 'Recherche',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="search" color={color} size={size} />
            ),
            tabBarButton: (props) => (
              <HapticTab
                {...props}
                onPress={() => router.push('/search-modal')}
              />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';

export default function SearchModal() {
  const router = useRouter();
  const navigation = useNavigation();
  const slideAnim = useRef(new Animated.Value(-80)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }, [slideAnim]);

  const close = () => {
    Animated.spring(slideAnim, {
      toValue: -80,
      useNativeDriver: true,
    }).start(() => {
      if (typeof navigation.canGoBack === 'function' && navigation.canGoBack()) {
        navigation.goBack();
      } else {
        router.replace('/');
      }
    });
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={close} />
      <Animated.View style={[styles.bar, { transform: [{ translateY: slideAnim }] }] }>
        <MaterialIcons name="search" size={24} color="#555" />
        <TextInput
          placeholder="Rechercher..."
          placeholderTextColor="#52525290"
          style={styles.input}
          autoFocus
          returnKeyType="search"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    zIndex: 100,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    borderRadius: 0,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },

});
import React, { useEffect } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View, StatusBar, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';

WebBrowser.maybeCompleteAuthSession();

export default function RegisterScreen() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "TON_IOS_CLIENT_ID.apps.googleusercontent.com",
    androidClientId: "TON_ANDROID_CLIENT_ID.apps.googleusercontent.com",
    webClientId: "TON_WEB_CLIENT_ID.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      handleGoogleSignIn(authentication?.accessToken);
    }
  }, [response]);

  const handleGoogleSignIn = (accessToken) => {
    if (accessToken) {
      Alert.alert("Connexion réussie", `Bienvenue !`);
    }
  };

  const handleGoogleLogin = () => {
    promptAsync();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header avec logo */}
      <View style={styles.header}>
        <Image source={require('@/assets/images/logo/logo.png')} style={styles.logo} />
      </View>

      {/* Contenu principal */}
      <View style={styles.content}>
        <View style={styles.textSection}>
          <Text style={styles.title}>Accédez à votre espace</Text>
          <Text style={styles.subtitle}>
            Connectez-vous ou Inscrivez-vous en une seule opération.
          </Text>
        </View>

        {/* Card de connexion */}
        <View style={styles.loginCard}>
          <TouchableOpacity
            onPress={handleGoogleLogin}
            disabled={!request}
            style={styles.googleBtn}
            activeOpacity={0.7}
          >
            <Image source={require('@/assets/images/icon/google.png')} style={styles.googleIcon} />
            <Text style={styles.googleText}>Continuer avec Google</Text>
          </TouchableOpacity>

          

         
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerLinks}>
          <TouchableOpacity>
            <Text style={styles.footerLink}>Aide</Text>
          </TouchableOpacity>
          <View style={styles.footerDot} />
          <TouchableOpacity>
            <Text style={styles.footerLink}>Confidentialité</Text>
          </TouchableOpacity>
          <View style={styles.footerDot} />
          <TouchableOpacity>
            <Text style={styles.footerLink}>Conditions</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.copyright}>© 2025 Digital. Tous droits réservés.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomWidth: 0,
    borderBottomColor: '#e9ecef',
  },
  logo: {
    width: 150,
    height: 150,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginTop: -40,
  },
  textSection: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
    lineHeight: 24,
    textAlign: 'center',
  },
 loginCard: {
  marginTop: 32,
 },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1.5,
    borderColor: "#dee2e6",
    paddingVertical: 4,
    borderRadius: 10,
  },
  googleIcon: {
    width:50,
    height:50,
  },
  googleText: {
    fontSize: 15,
    color: "#495057",
    fontWeight: "600",
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 28,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#dee2e6',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 13,
    color: '#adb5bd',
    fontWeight: '600',
    letterSpacing: 1,
  },
  emailBtn: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  emailBtnText: {
    fontSize: 15,
    color: "#ffffff",
    fontWeight: "600",
  },
  createAccountBtn: {
    marginTop: 24,
    alignItems: 'center',
  },
  createAccountText: {
    fontSize: 14,
    color: '#6c757d',
  },
  createAccountLink: {
    color: '#1a1a1a',
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  footerLink: {
    fontSize: 13,
    color: '#6c757d',
    fontWeight: '500',
  },
  footerDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#adb5bd',
    marginHorizontal: 12,
  },
  copyright: {
    fontSize: 12,
    color: '#adb5bd',
  },
});

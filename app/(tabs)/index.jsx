import React, { useState } from 'react';
import { colorScheme } from 'nativewind';
import { MaterialIcons } from '@expo/vector-icons';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const isDark = colorScheme === 'dark';

  // Catégories de services
  const categories = [
    { title: "Sites Web", icon: "language", link: "/sites-web", color: "#3b82f6" },
    { title: "Marketing", icon: "campaign", link: "/marketing-digital", color: "#8b5cf6" },
    { title: "Management", icon: "groups", link: "/community-management", color: "#ec4899" },
    { title: "Branding", icon: "brush", link: "/branding-design", color: "#f59e0b" },
    { title: "Dév. Web", icon: "code", link: "/developpement-web", color: "#10b981" },
    { title: "Publicité", icon: "trending-up", link: "/ads", color: "#ef4444" },
    { title: "SEO", icon: "search", link: "/seo", color: "#06b6d4" },
    { title: "Contenu", icon: "movie", link: "/contenu", color: "#f97316" },
  ];

  // Services populaires
  const popularServices = [
    {
      title: "Création de site vitrine",
      price: "À partir de 1 500€",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      rating: 4.8,
      reviews: 124
    },
    {
      title: "Campagne publicitaire",
      price: "À partir de 800€",
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800",
      rating: 4.9,
      reviews: 89
    },
    {
      title: "Logo & identité visuelle",
      price: "À partir de 600€",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
      rating: 4.7,
      reviews: 156
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0a0a0a' : '#f8f9fa' }]}>
      
      {/* ---------- HEADER FIXE ---------- */}
      <View style={[styles.header, { backgroundColor: isDark ? '#0a0a0a' : '#ffffffff' }]}>
        <View style={styles.headerLeft}>
          <Image 
            source={require('@/assets/images/logo/logo.png')} 
            style={styles.logo} 
          />
          <Text style={[styles.headerText, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
            Digital
          </Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.loginBtn} >
            <MaterialIcons name="mail" size={24} color={isDark ? '#ffffff' : '#1a1a1a9d'} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.notificationBtn}>
            <MaterialIcons name="notifications-none" size={24} color={isDark ? '#ffffff' : '#1a1a1a9d'} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>

          <TouchableOpacity>
            <Image 
              source={require('@/assets/images/icon/user.png')} 
              style={[styles.avatar, { borderColor: isDark ? '#ffffff1a' : '#0000001a' }]} 
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------- CONTENU DÉFILABLE ---------- */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 100 }} // hauteur du header
      >
        {/* ---------- HERO ---------- */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
              Accélérez votre{'\n'}transformation digitale
            </Text>
            <Text style={[styles.heroSubtitle, { color: isDark ? '#ffffff99' : '#6c757d' }]}>
              Des solutions sur-mesure pour propulser votre business en ligne
            </Text>

            {/* Barre de recherche */}
            <View style={[styles.searchContainer, { 
              backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
              borderColor: isDark ? '#ffffff1a' : '#dee2e6'
            }]}>
              <MaterialIcons name="search" size={22} color={isDark ? '#ffffff66' : '#6c757d'} />
              <TextInput
                style={[styles.searchInput, { color: isDark ? '#ffffff' : '#1a1a1a' }]}
                placeholder="Rechercher un service..."
                placeholderTextColor={isDark ? '#ffffff66' : '#adb5bd'}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          <Image 
            source={require('@/assets/images/background/hero.webp')} 
            style={styles.heroImage}
            contentFit="cover"
          />
        </View>

        {/* ---------- CATÉGORIES ---------- */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
            Nos services
          </Text>

          <View style={styles.categoriesGrid}>
            {categories.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.categoryCard, { 
                  backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
                  borderColor: isDark ? '#ffffff0d' : '#0000000d'
                }]}
                onPress={() => router.push(item.link)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: item.color + '15' }]}>
                  <MaterialIcons name={item.icon} size={28} color={item.color} />
                </View>
                <Text style={[styles.categoryText, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ---------- SERVICES POPULAIRES ---------- */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
              Services populaires
            </Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20 }}>
            {popularServices.map((service, index) => (
              <TouchableOpacity 
                key={index}
                style={[styles.serviceCard, { 
                  backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
                  borderColor: isDark ? '#ffffff0d' : '#0000000d'
                }]}
              >
                <Image source={{ uri: service.image }} style={styles.serviceImage} />

                <View style={styles.serviceInfo}>
                  <Text style={[styles.serviceTitle, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>
                    {service.title}
                  </Text>

                  <View style={styles.serviceRating}>
                    <MaterialIcons name="star" size={16} color="#fbbf24" />
                    <Text style={[styles.ratingText, { color: isDark ? '#ffffff99' : '#6c757d' }]}>
                      {service.rating} ({service.reviews})
                    </Text>
                  </View>

                  <Text style={styles.servicePrice}>{service.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ---------- STATISTIQUES ---------- */}
        <View style={[styles.statsSection, { 
          backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
          borderColor: isDark ? '#ffffff0d' : '#0000000d'
        }]}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>500+</Text>
            <Text style={[styles.statLabel, { color: isDark ? '#ffffff99' : '#6c757d' }]}>Projets réalisés</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: isDark ? '#ffffff1a' : '#dee2e6' }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>98%</Text>
            <Text style={[styles.statLabel, { color: isDark ? '#ffffff99' : '#6c757d' }]}>Satisfaction</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: isDark ? '#ffffff1a' : '#dee2e6' }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: isDark ? '#ffffff' : '#1a1a1a' }]}>24/7</Text>
            <Text style={[styles.statLabel, { color: isDark ? '#ffffff99' : '#6c757d' }]}>Support</Text>
          </View>
        </View>

        {/* ---------- CTA ---------- */}
        <View style={styles.ctaSection}>
          <View style={[styles.ctaCard, { backgroundColor: '#1a1a1a' }]}>
            <Text style={styles.ctaTitle}>Prêt à démarrer ?</Text>
            <Text style={styles.ctaSubtitle}>
              Discutons de votre projet et trouvons la meilleure solution ensemble
            </Text>

            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaButtonText}>Demander un devis</Text>
              <MaterialIcons name="arrow-forward" size={20} color="#1a1a1a" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },

  headerLeft: { flexDirection: 'row', alignItems: 'center' },

  logo: { width: 40, height: 40, marginRight: 8 },

  headerText: { fontSize: 24, fontWeight: '700', letterSpacing: -0.5 },

  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },

  notificationBtn: { position: 'relative' },

  notificationBadge: {
    position: 'absolute', top: 0, right: 0,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: '#ef4444',
  },

  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2 },

  heroSection: { marginHorizontal: 20, marginBottom: 32, position: 'relative' },

  heroContent: { paddingVertical: 32 },

  heroTitle: { fontSize: 32, fontWeight: '700', lineHeight: 40, marginBottom: 12 },

  heroSubtitle: { fontSize: 16, lineHeight: 24, marginBottom: 24 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1 },

  searchInput: { flex: 1, marginLeft: 12, fontSize: 15 },

  heroImage: { width: '100%', height: 180, borderRadius: 16, marginTop: 20 },

  section: { marginBottom: 32, paddingHorizontal: 20 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, alignItems: 'center' },

  sectionTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },

  seeAllText: { fontSize: 14, color: '#3b82f6', fontWeight: '600' },

  categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },

  categoryCard: { width: (width - 52)/4, aspectRatio: 1, borderRadius: 16, borderWidth: 1, padding: 8, alignItems: 'center', justifyContent: 'center' },

  categoryIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },

  categoryText: { fontSize: 11, fontWeight: '600', textAlign: 'center' },

  serviceCard: { width: 260, borderRadius: 16, marginRight: 16, borderWidth: 1, overflow: 'hidden' },

  serviceImage: { width: '100%', height: 140 },

  serviceInfo: { padding: 16 },

  serviceTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },

  serviceRating: { flexDirection: 'row', alignItems: 'center', gap: 4 },

  ratingText: { fontSize: 13 },

  servicePrice: { fontSize: 15, fontWeight: '700', color: '#3b82f6' },

  statsSection: { marginHorizontal: 20, marginBottom: 32, flexDirection: 'row', borderRadius: 16, padding: 24, borderWidth: 1 },

  statItem: { flex: 1, alignItems: 'center' },

  statNumber: { fontSize: 28, fontWeight: '700', marginBottom: 4 },

  statLabel: { fontSize: 13 },

  statDivider: { width: 1, height: '100%' },

  ctaSection: { paddingHorizontal: 20, marginBottom: 32 },

  ctaCard: { borderRadius: 20, padding: 28, alignItems: 'center' },

  ctaTitle: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: 8 },

  ctaSubtitle: { fontSize: 15, color: '#ffffff99', textAlign: 'center', marginBottom: 24 },

  ctaButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12, gap: 8 },

  ctaButtonText: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
});

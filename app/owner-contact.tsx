import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import { Vehicle, Owner, fetchVehicleById, fetchOwnerById } from '@/data/mockData';

export default function OwnerContactScreen() {
  const params = useLocalSearchParams();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [owner, setOwner] = useState<Owner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [params]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (params.vehicleId) {
        const vehicleData = await fetchVehicleById(params.vehicleId as string);
        setVehicle(vehicleData);
      }
      if (params.ownerId) {
        const ownerData = await fetchOwnerById(params.ownerId as string);
        setOwner(ownerData);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    if (owner?.phone) {
      Linking.openURL(`tel:${owner.phone}`).catch(() => {
        Alert.alert('Error', 'Unable to make phone call');
      });
    }
  };

  const handleWhatsApp = () => {
    if (owner?.whatsapp) {
      const phoneNumber = owner.whatsapp.replace(/[^0-9]/g, '');
      const message = vehicle
        ? `Hi! I'm interested in renting your ${vehicle.title}`
        : `Hi! I'm interested in your vehicle listing`;
      
      Linking.openURL(`whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`).catch(() => {
        Alert.alert('Error', 'WhatsApp is not installed');
      });
    }
  };

  const handleGetDirections = () => {
    if (vehicle) {
      const url = `https://www.google.com/maps/search/?api=1&query=${vehicle.coordinates.latitude},${vehicle.coordinates.longitude}`;
      Linking.openURL(url).catch(() => {
        Alert.alert('Error', 'Unable to open maps');
      });
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      </SafeAreaView>
    );
  }

  if (!owner || !vehicle) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
          <Text style={styles.errorText}>Information not found</Text>
          <Button title="Go Back" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Owner</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Message */}
        <View style={styles.successBanner}>
          <Ionicons name="checkmark-circle" size={48} color="#10B981" />
          <Text style={styles.successTitle}>Vehicle Selected!</Text>
          <Text style={styles.successText}>
            You can now contact the owner to arrange pickup and payment
          </Text>
        </View>

        {/* Owner Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Owner Information</Text>
          
          <View style={styles.ownerHeader}>
            <Image source={owner.avatar} style={styles.ownerAvatar} />
            <View style={styles.ownerInfo}>
              <Text style={styles.ownerName}>{owner.name}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#FFB800" />
                <Text style={styles.ratingText}>{owner.rating}</Text>
                <Text style={styles.vehiclesText}>• {owner.vehiclesListed} vehicles</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Contact Buttons */}
          <View style={styles.contactButtons}>
            <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
              <View style={styles.contactIconContainer}>
                <Ionicons name="call" size={24} color="#FF6B35" />
              </View>
              <Text style={styles.contactButtonText}>Call</Text>
              <Text style={styles.contactDetail}>{owner.phone}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactButton} onPress={handleWhatsApp}>
              <View style={[styles.contactIconContainer, { backgroundColor: '#E7F9F4' }]}>
                <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
              </View>
              <Text style={styles.contactButtonText}>WhatsApp</Text>
              <Text style={styles.contactDetail}>{owner.whatsapp}</Text>
            </TouchableOpacity>
          </View>

          {owner.notes && (
            <>
              <View style={styles.divider} />
              <View style={styles.notesSection}>
                <View style={styles.notesHeader}>
                  <Ionicons name="information-circle" size={20} color="#6B7280" />
                  <Text style={styles.notesTitle}>Owner Notes</Text>
                </View>
                <Text style={styles.notesText}>{owner.notes}</Text>
              </View>
            </>
          )}
        </View>

        {/* Vehicle Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vehicle Details</Text>
          
          <View style={styles.vehicleHeader}>
            <Image source={vehicle.images[0]} style={styles.vehicleImage} />
            <View style={styles.vehicleInfo}>
              <Text style={styles.vehicleTitle} numberOfLines={2}>
                {vehicle.title}
              </Text>
              <Text style={styles.vehiclePrice}>LKR {vehicle.pricePerDay}/day</Text>
            </View>
          </View>
        </View>

        {/* Location Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pickup Location</Text>
          
          <View style={styles.locationInfo}>
            <Ionicons name="location" size={24} color="#FF6B35" />
            <View style={styles.locationText}>
              <Text style={styles.locationName}>{vehicle.location}</Text>
              <Text style={styles.locationCoords}>
                {vehicle.coordinates.latitude.toFixed(4)}, {vehicle.coordinates.longitude.toFixed(4)}
              </Text>
            </View>
          </View>

          <Button
            title="Get Directions"
            onPress={handleGetDirections}
            variant="outline"
            style={styles.directionsButton}
          />

          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={48} color="#9CA3AF" />
            <Text style={styles.mapText}>Map view placeholder</Text>
          </View>
        </View>

        {/* Important Notice */}
        <View style={styles.noticeCard}>
          <View style={styles.noticeHeader}>
            <Ionicons name="shield-checkmark" size={24} color="#3B82F6" />
            <Text style={styles.noticeTitle}>Important Reminders</Text>
          </View>
          <Text style={styles.noticeText}>
            • Always verify the vehicle condition before payment{'\n'}
            • Request to see the owner's ID and vehicle documents{'\n'}
            • Take photos of the vehicle before and after rental{'\n'}
            • Agree on all terms (insurance, fuel, damages) in writing{'\n'}
            • TourHouse does not handle payments - arrange directly with owner
          </Text>
        </View>

        <View style={styles.footer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 16,
    marginBottom: 24,
  },
  successBanner: {
    backgroundColor: '#ECFDF5',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#065F46',
    marginTop: 12,
  },
  successText: {
    fontSize: 14,
    color: '#047857',
    textAlign: 'center',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  ownerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ownerAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5E7EB',
  },
  ownerInfo: {
    marginLeft: 16,
    flex: 1,
  },
  ownerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 4,
  },
  vehiclesText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  contactButtons: {
    gap: 12,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF5F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  contactDetail: {
    fontSize: 14,
    color: '#6B7280',
  },
  notesSection: {
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 8,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400E',
    marginLeft: 8,
  },
  notesText: {
    fontSize: 14,
    color: '#78350F',
    lineHeight: 20,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  vehicleInfo: {
    marginLeft: 16,
    flex: 1,
  },
  vehicleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  vehiclePrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF6B35',
    marginTop: 4,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    marginLeft: 12,
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  locationCoords: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  directionsButton: {
    marginBottom: 16,
  },
  mapPlaceholder: {
    backgroundColor: '#F3F4F6',
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
  },
  mapText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  noticeCard: {
    backgroundColor: '#EFF6FF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E40AF',
    marginLeft: 8,
  },
  noticeText: {
    fontSize: 13,
    color: '#1E3A8A',
    lineHeight: 22,
  },
  footer: {
    height: 32,
  },
});

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { VehicleCard } from '@/components/vehicle-card';
import { FilterChips } from '@/components/ui/filter-chips';
import { Vehicle, fetchVehicles, vehicleTypes } from '@/data/mockData';

export default function HomeScreen() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDriverOption, setSelectedDriverOption] = useState<'all' | 'with' | 'without'>('all');

  useEffect(() => {
    loadVehicles();
  }, [selectedType, selectedDriverOption]);

  const loadVehicles = async () => {
    setLoading(true);
    try {
      const filters: any = {};
      if (selectedType !== 'all') {
        filters.type = selectedType;
      }
      if (selectedDriverOption === 'with') {
        filters.withDriver = true;
      } else if (selectedDriverOption === 'without') {
        filters.withDriver = false;
      }
      
      const data = await fetchVehicles(filters);
      setVehicles(data);
    } catch (error) {
      console.error('Error loading vehicles:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadVehicles();
  };

  const handleVehiclePress = (vehicleId: string) => {
    router.push(`/vehicle-details?id=${vehicleId}`);
  };

  const handleSearch = () => {
    router.push('/search');
  };

  const driverOptions = [
    { value: 'all', label: 'All' },
    { value: 'with', label: 'With Driver' },
    { value: 'without', label: 'Self Drive' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome to</Text>
          <Text style={styles.appName}>TourHouse</Text>
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Ionicons name="search" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      {/* Location */}
      <TouchableOpacity style={styles.locationBar}>
        <Ionicons name="location" size={20} color="#FF6B35" />
        <Text style={styles.locationText}>Sri Lanka</Text>
        <Ionicons name="chevron-down" size={20} color="#6B7280" />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#FF6B35']} />
        }
      >
        {/* Featured Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Find Your Perfect Ride</Text>
          <Text style={styles.bannerSubtitle}>
            Explore Sri Lanka with our trusted vehicle rentals
          </Text>
        </View>

        {/* Vehicle Type Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Type</Text>
          <FilterChips
            options={vehicleTypes}
            selectedValue={selectedType}
            onSelect={setSelectedType}
          />
        </View>

        {/* Driver Option Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Driver Options</Text>
          <FilterChips
            options={driverOptions}
            selectedValue={selectedDriverOption}
            onSelect={(value) => setSelectedDriverOption(value as any)}
          />
        </View>

        {/* Vehicles List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available Vehicles</Text>
            <Text style={styles.resultsCount}>{vehicles.length} found</Text>
          </View>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FF6B35" />
            </View>
          ) : vehicles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="car-outline" size={64} color="#D1D5DB" />
              <Text style={styles.emptyText}>No vehicles found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
            </View>
          ) : (
            vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onPress={() => handleVehiclePress(vehicle.id)}
              />
            ))
          )}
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
  },
  greeting: {
    fontSize: 14,
    color: '#6B7280',
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF6B35',
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  banner: {
    backgroundColor: '#FF6B35',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  resultsCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  footer: {
    height: 32,
  },
});

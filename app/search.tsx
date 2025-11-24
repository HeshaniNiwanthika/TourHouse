import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { InputField } from '@/components/ui/input-field';
import { FilterChips } from '@/components/ui/filter-chips';
import { Button } from '@/components/ui/button';
import { vehicleTypes, locations } from '@/data/mockData';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [withDriver, setWithDriver] = useState<boolean | undefined>(undefined);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (selectedType !== 'all') params.append('type', selectedType);
    if (selectedLocation) params.append('location', selectedLocation);
    if (withDriver !== undefined) params.append('withDriver', String(withDriver));
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    
    router.push(`/explore?${params.toString()}`);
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
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search & Filter</Text>
        <TouchableOpacity onPress={() => {
          setSearchQuery('');
          setSelectedType('all');
          setSelectedLocation('');
          setWithDriver(undefined);
          setMinPrice('');
          setMaxPrice('');
        }}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Search</Text>
          <InputField
            icon="search"
            placeholder="Search vehicles..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Vehicle Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Type</Text>
          <FilterChips
            options={vehicleTypes}
            selectedValue={selectedType}
            onSelect={setSelectedType}
          />
        </View>

        {/* Driver Option */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Driver Option</Text>
          <FilterChips
            options={driverOptions}
            selectedValue={withDriver === undefined ? 'all' : withDriver ? 'with' : 'without'}
            onSelect={(value) => {
              if (value === 'all') setWithDriver(undefined);
              else if (value === 'with') setWithDriver(true);
              else setWithDriver(false);
            }}
          />
        </View>

        {/* Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.locationContainer}>
            {locations.map((location) => (
              <TouchableOpacity
                key={location}
                style={[
                  styles.locationChip,
                  selectedLocation === location && styles.locationChipSelected,
                ]}
                onPress={() => setSelectedLocation(location === selectedLocation ? '' : location)}
              >
                <Text style={[
                  styles.locationChipText,
                  selectedLocation === location && styles.locationChipTextSelected,
                ]}>
                  {location}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Price Range */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Range (LKR per day)</Text>
          <View style={styles.priceRow}>
            <InputField
              placeholder="Min"
              keyboardType="numeric"
              value={minPrice}
              onChangeText={setMinPrice}
              style={{ flex: 1 }}
            />
            <Text style={styles.priceSeparator}>-</Text>
            <InputField
              placeholder="Max"
              keyboardType="numeric"
              value={maxPrice}
              onChangeText={setMaxPrice}
              style={{ flex: 1 }}
            />
          </View>
        </View>

        <View style={styles.footer} />
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomBar}>
        <Button
          title="Apply Filters"
          onPress={handleSearch}
          size="large"
          style={styles.searchButton}
        />
      </View>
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
  resetText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  locationContainer: {
    gap: 8,
  },
  locationChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  locationChipSelected: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  locationChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4B5563',
  },
  locationChipTextSelected: {
    color: '#FFFFFF',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceSeparator: {
    fontSize: 18,
    color: '#6B7280',
    marginBottom: 16,
  },
  footer: {
    height: 100,
  },
  bottomBar: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  searchButton: {
    width: '100%',
  },
});

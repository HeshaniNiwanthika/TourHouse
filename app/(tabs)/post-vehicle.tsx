import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InputField } from '@/components/ui/input-field';
import { Button } from '@/components/ui/button';
import { FilterChips } from '@/components/ui/filter-chips';
import { vehicleTypes } from '@/data/mockData';

export default function PostVehicleScreen() {
  const [vehicleType, setVehicleType] = useState('car');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [withDriver, setWithDriver] = useState('without');
  const [contactNumber, setContactNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !description || !price || !location || !contactNumber) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Success!',
        'Your vehicle has been listed successfully. It will be reviewed and published soon.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Reset form
              setTitle('');
              setDescription('');
              setPrice('');
              setLocation('');
              setContactNumber('');
              setVehicleType('car');
              setWithDriver('without');
            },
          },
        ]
      );
    }, 1500);
  };

  const driverOptions = [
    { value: 'with', label: 'With Driver' },
    { value: 'without', label: 'Self Drive' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>List Your Vehicle</Text>
        <Text style={styles.headerSubtitle}>Share your vehicle with tourists</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image Upload Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Photos *</Text>
          <TouchableOpacity style={styles.imageUpload}>
            <Ionicons name="camera-outline" size={48} color="#9CA3AF" />
            <Text style={styles.imageUploadText}>Tap to upload photos</Text>
            <Text style={styles.imageUploadHint}>Add up to 5 photos</Text>
          </TouchableOpacity>
        </View>

        {/* Vehicle Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Type *</Text>
          <FilterChips
            options={vehicleTypes.filter((t) => t.value !== 'all')}
            selectedValue={vehicleType}
            onSelect={setVehicleType}
          />
        </View>

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          <InputField
            label="Vehicle Title *"
            icon="car-outline"
            placeholder="e.g., Toyota Aqua 2020"
            value={title}
            onChangeText={setTitle}
          />
          <InputField
            label="Description *"
            icon="document-text-outline"
            placeholder="Describe your vehicle..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={{ height: 100 }}
          />
        </View>

        {/* Pricing & Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pricing & Location</Text>
          <InputField
            label="Price per Day (LKR) *"
            icon="cash-outline"
            placeholder="e.g., 5000"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
          <InputField
            label="Location *"
            icon="location-outline"
            placeholder="e.g., Colombo, Kandy"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* Driver Option */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Driver Option *</Text>
          <FilterChips
            options={driverOptions}
            selectedValue={withDriver}
            onSelect={setWithDriver}
          />
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <InputField
            label="Contact Number *"
            icon="call-outline"
            placeholder="+94 XX XXX XXXX"
            value={contactNumber}
            onChangeText={setContactNumber}
            keyboardType="phone-pad"
          />
          <Text style={styles.contactNote}>
            <Ionicons name="information-circle-outline" size={16} color="#6B7280" />
            {' '}Your contact details will be shown to interested renters
          </Text>
        </View>

        <View style={styles.footer} />
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.bottomBar}>
        <Button
          title={loading ? 'Submitting...' : 'List Vehicle'}
          onPress={handleSubmit}
          size="large"
          loading={loading}
          style={styles.submitButton}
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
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
  imageUpload: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
  },
  imageUploadText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4B5563',
    marginTop: 12,
  },
  imageUploadHint: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
  },
  contactNote: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
    lineHeight: 18,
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
  submitButton: {
    width: '100%',
  },
});

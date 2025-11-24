import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Vehicle } from '@/data/mockData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

interface VehicleCardProps {
  vehicle: Vehicle;
  onPress: () => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={vehicle.images[0] as ImageSourcePropType} style={styles.image} />
      
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {vehicle.withDriver ? 'With Driver' : 'Self Drive'}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {vehicle.title}
          </Text>
          <Text style={styles.price}>LKR {vehicle.pricePerDay}</Text>
        </View>

        <Text style={styles.priceLabel}>per day</Text>

        <View style={styles.info}>
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={16} color="#6B7280" />
            <Text style={styles.infoText}>{vehicle.location}</Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="star" size={16} color="#FFB800" />
            <Text style={styles.infoText}>
              {vehicle.rating} ({vehicle.reviews})
            </Text>
          </View>
        </View>

        <View style={styles.type}>
          <Ionicons
            name={getVehicleIcon(vehicle.type)}
            size={18}
            color="#FF6B35"
          />
          <Text style={styles.typeText}>{getVehicleLabel(vehicle.type)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const getVehicleIcon = (type: string): any => {
  const icons: { [key: string]: any } = {
    car: 'car-outline',
    van: 'bus-outline',
    bike: 'bicycle-outline',
    bicycle: 'bicycle-outline',
    'tuk-tuk': 'car-sport-outline',
    suv: 'car-outline',
    scooter: 'bicycle-outline',
    jeep: 'car-outline',
  };
  return icons[type] || 'car-outline';
};

const getVehicleLabel = (type: string): string => {
  const labels: { [key: string]: string } = {
    car: 'Car',
    van: 'Van',
    bike: 'Bike',
    bicycle: 'Bicycle',
    'tuk-tuk': 'Tuk-Tuk',
    suv: 'SUV',
    scooter: 'Scooter',
    jeep: 'Jeep',
  };
  return labels[type] || type;
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#E5E7EB',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
    marginRight: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF6B35',
  },
  priceLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'right',
    marginBottom: 12,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
  },
  type: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  typeText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
});

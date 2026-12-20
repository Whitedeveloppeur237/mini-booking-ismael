
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

type Tab = 'book' | 'bookings';

type Service = {
  id: string;
  name: string;
  price: number;
};

const SERVICES: Service[] = [
  { id: '1', name: 'Haircut', price: 500 },
  { id: '2', name: 'Beard Trim', price: 300 },
  { id: '3', name: 'Facial', price: 1500 },
  { id: '4', name: 'Hair Wash', price: 200 },
  { id: '5', name: 'Head Massage', price: 400 },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('book');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mini Booking</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'book' && styles.activeTab]}
          onPress={() => setTab('book')}
        >
          <Text style={[styles.tabText, tab === 'book' && styles.activeTabText]}>
            Book
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tab === 'bookings' && styles.activeTab]}
          onPress={() => setTab('bookings')}
        >
          <Text style={[styles.tabText, tab === 'bookings' && styles.activeTabText]}>
            My Bookings
          </Text>
        </TouchableOpacity>
      </View>

      {tab === 'book' ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Choose a service</Text>

          {SERVICES.map((service) => {
            const isSelected = selectedServiceId === service.id;

            return (
              <TouchableOpacity
                key={service.id}
                style={[
                  styles.serviceCard,
                  isSelected && styles.selectedService,
                ]}
                onPress={() => setSelectedServiceId(service.id)}
              >
                <View>
                  <Text
                    style={[
                      styles.serviceName,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {service.name}
                  </Text>

                  <Text
                    style={[
                      styles.servicePrice,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    Rs {service.price}
                  </Text>
                </View>

                {isSelected && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text style={styles.heading}>My Bookings</Text>
          <Text style={styles.description}>No bookings yet.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#252B42',
    marginVertical: 20,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#E5E7EF',
    borderRadius: 12,
    padding: 5,
  },
  tab: {
    flex: 1,
    padding: 13,
    alignItems: 'center',
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    color: '#73798B',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#252B42',
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#252B42',
    marginBottom: 18,
  },
  description: {
    fontSize: 15,
    color: '#73798B',
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EF',
  },
  selectedService: {
    backgroundColor: '#252B42',
    borderColor: '#252B42',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252B42',
    marginBottom: 5,
  },
  servicePrice: {
    fontSize: 14,
    color: '#73798B',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

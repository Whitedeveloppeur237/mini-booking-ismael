
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

type Tab = 'book' | 'bookings';

type Service = {
  id: string;
  name: string;
  price: number;
};

type Booking = {
  id: string;
  serviceName: string;
  price: number;
  time: string;
  customerName: string;
};

const SERVICES: Service[] = [
  { id: '1', name: 'Haircut', price: 500 },
  { id: '2', name: 'Beard Trim', price: 300 },
  { id: '3', name: 'Facial', price: 1500 },
  { id: '4', name: 'Hair Wash', price: 200 },
  { id: '5', name: 'Head Massage', price: 400 },
];

const TIMES = [
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

export default function App() {
  const [tab, setTab] = useState<Tab>('book');
  const [selectedServiceId, setSelectedServiceId] =
    useState<string | null>(null);
  const [selectedTime, setSelectedTime] =
    useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);

  const reservedTimes = bookings.map((booking) => booking.time);

  const totalBookings = bookings.length;

  const totalPrice = bookings.reduce(
    (total, booking) => total + booking.price,
    0,
  );

  const handleBooking = () => {
    if (
      !selectedServiceId ||
      !selectedTime ||
      !customerName.trim()
    ) {
      Alert.alert(
        'Missing information',
        'Please select a service, a time and enter your name.',
      );
      return;
    }

    if (reservedTimes.includes(selectedTime)) {
      Alert.alert(
        'Time unavailable',
        'This time slot has already been booked. Please choose another time.',
      );
      setSelectedTime(null);
      return;
    }

    const selectedService = SERVICES.find(
      (service) => service.id === selectedServiceId,
    );

    if (!selectedService) {
      return;
    }

    const newBooking: Booking = {
      id: Date.now().toString(),
      serviceName: selectedService.name,
      price: selectedService.price,
      time: selectedTime,
      customerName: customerName.trim(),
    };

    setBookings((previousBookings) => [
      ...previousBookings,
      newBooking,
    ]);

    setSelectedServiceId(null);
    setSelectedTime(null);
    setCustomerName('');

    Alert.alert(
      'Booking successful',
      'Your appointment has been booked successfully!',
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    Alert.alert(
      'Cancel booking',
      'Are you sure you want to cancel this booking?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes, cancel',
          style: 'destructive',
          onPress: () => {
            setBookings((previousBookings) =>
              previousBookings.filter(
                (booking) => booking.id !== bookingId,
              ),
            );

            Alert.alert(
              'Booking cancelled',
              'Your booking has been cancelled successfully.',
            );
          },
        },
      ],
    );
  };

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

          <Text style={styles.heading}>Choose a time</Text>

          <View style={styles.timesContainer}>
            {TIMES.map((time) => {
              const isSelected = selectedTime === time;
              const isReserved = reservedTimes.includes(time);

              return (
                <TouchableOpacity
                  key={time}
                  disabled={isReserved}
                  style={[
                    styles.timeCard,
                    isSelected && styles.selectedTime,
                    isReserved && styles.reservedTime,
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text
                    style={[
                      styles.timeText,
                      isSelected && styles.selectedText,
                      isReserved && styles.reservedText,
                    ]}
                  >
                    {time}
                  </Text>

                  {isReserved && (
                    <Text style={styles.reservedLabel}>
                      Booked
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.heading}>Your name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={customerName}
            onChangeText={setCustomerName}
          />

          <TouchableOpacity
            style={styles.bookButton}
            onPress={handleBooking}
          >
            <Text style={styles.bookButtonText}>
              Book Appointment
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>My Bookings</Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>
              Total bookings
            </Text>
            <Text style={styles.summaryValue}>
              {totalBookings}
            </Text>

            <Text style={styles.summaryLabel}>
              Total amount
            </Text>
            <Text style={styles.summaryValue}>
              Rs {totalPrice}
            </Text>
          </View>

          {bookings.length === 0 ? (
            <Text style={styles.description}>
              No bookings yet.
            </Text>
          ) : (
            bookings.map((booking) => (
              <View key={booking.id} style={styles.bookingCard}>
                <Text style={styles.bookingService}>
                  {booking.serviceName}
                </Text>

                <Text style={styles.bookingDetail}>
                  Customer: {booking.customerName}
                </Text>

                <Text style={styles.bookingDetail}>
                  Time: {booking.time}
                </Text>

                <Text style={styles.bookingPrice}>
                  Rs {booking.price}
                </Text>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => handleCancelBooking(booking.id)}
                >
                  <Text style={styles.cancelButtonText}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>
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
    paddingBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#252B42',
    marginTop: 15,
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
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeCard: {
    width: '30%',
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EF',
  },
  selectedTime: {
    backgroundColor: '#252B42',
    borderColor: '#252B42',
  },
  reservedTime: {
    backgroundColor: '#E1E2E7',
    borderColor: '#E1E2E7',
  },
  timeText: {
    color: '#252B42',
    fontWeight: '600',
  },
  reservedText: {
    color: '#999999',
  },
  reservedLabel: {
    fontSize: 10,
    color: '#888888',
    marginTop: 4,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EF',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  bookButton: {
    backgroundColor: '#252B42',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5E7EF',
  },
  bookingService: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252B42',
    marginBottom: 10,
  },
  bookingDetail: {
    fontSize: 14,
    color: '#73798B',
    marginBottom: 7,
  },
  bookingPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252B42',
    marginTop: 5,
  },
  cancelButton: {
    backgroundColor: '#FCE8E8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  cancelButtonText: {
    color: '#D93030',
    fontSize: 14,
    fontWeight: 'bold',
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EF',
  },
  summaryLabel: {
    color: '#73798B',
    fontSize: 14,
    marginBottom: 5,
  },
  summaryValue: {
    color: '#252B42',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});

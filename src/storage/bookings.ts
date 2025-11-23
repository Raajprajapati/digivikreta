import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking } from '../types';

const BOOKINGS_KEY = '@bookings';

// Get the bookings from the local storage
export const getBookings = async (): Promise<Booking[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(BOOKINGS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch bookings', e);
        return [];
    }
};


// Save the bookings to the local storage
export const saveBooking = async (booking: Booking): Promise<void> => {
    try {
        const existingBookings = await getBookings();
        const newBookings = [...existingBookings, booking];
        await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(newBookings));
    } catch (e) {
        console.error('Failed to save booking', e);
        throw e;
    }
};

// Delete the booking from the local storage
export const deleteBooking = async (id: string): Promise<void> => {
    try {
        const existingBookings = await getBookings();
        const newBookings = existingBookings.filter(b => b.id !== id);
        await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(newBookings));
    } catch (e) {
        console.error('Failed to delete booking', e);
        throw e;
    }
};

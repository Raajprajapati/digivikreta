import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Booking } from '../types';
import { getBookings, deleteBooking } from '../storage/bookings';
import { COLORS, SPACING, FONTS } from '../constants/theme';

export default function BookingsListScreen() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    const loadBookings = async () => {
        setLoading(true);
        const data = await getBookings();
        setBookings(data);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadBookings();
        }, [])
    );

    const handleDelete = (id: string) => {
        Alert.alert(
            'Delete Booking',
            'Are you sure you want to delete this booking?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteBooking(id);
                        loadBookings();
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Booking }) => (
        <View style={styles.card}>
            <View style={styles.cardContent}>
                <Text style={styles.serviceName}>{item.serviceName}</Text>
                <Text style={styles.dateTime}>{item.date} at {item.time}</Text>
                {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={24} color={COLORS.error} />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            {bookings.length === 0 && !loading ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No bookings found.</Text>
                    <Text style={styles.emptySubText}>Go to Services to make a booking.</Text>
                </View>
            ) : (
                <FlatList
                    data={bookings}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    refreshing={loading}
                    onRefresh={loadBookings}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SPACING.m,
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardContent: {
        flex: 1,
    },
    serviceName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.xs,
        fontFamily: FONTS.bold,
    },
    dateTime: {
        fontSize: 16,
        color: COLORS.primary,
        marginBottom: SPACING.xs,
        fontFamily: FONTS.regular,
    },
    notes: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontStyle: 'italic',
        fontFamily: FONTS.regular,
    },
    deleteButton: {
        padding: SPACING.s,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.s,
        fontFamily: FONTS.bold,
    },
    emptySubText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        fontFamily: FONTS.regular,
    },
});

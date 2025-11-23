import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import DateTimePicker from '@react-native-community/datetimepicker';
import { v4 as uuidv4 } from 'uuid';
import { RootStackParamList } from '../navigation/types';
import Input from '../components/Input';
import Button from '../components/Button';
import { saveBooking } from '../storage/bookings';
import { COLORS, SPACING, FONTS } from '../constants/theme';
import "react-native-get-random-values";

type BookingFormRouteProp = RouteProp<RootStackParamList, 'BookingForm'>;
type BookingFormNavigationProp = StackNavigationProp<RootStackParamList, 'BookingForm'>;

export default function BookingFormScreen() {
    const route = useRoute<BookingFormRouteProp>();
    const navigation = useNavigation<BookingFormNavigationProp>();
    const { serviceId, serviceName } = route.params;

    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date());
    const [notes, setNotes] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(true);
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const handleTimeChange = (event: any, selectedTime?: Date) => {
        setShowTimePicker(true);
        if (selectedTime) {
            setTime(selectedTime);
        }
    };

    const handleConfirmBooking = async () => {
        setLoading(true);
        try {
            const booking = {
                id: uuidv4(),
                serviceId,
                serviceName,
                date: date.toISOString().split('T')[0],
                time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                notes,
            };

            await saveBooking(booking);
            Alert.alert('Success', 'Booking confirmed!', [
                { text: 'OK', onPress: () => navigation.navigate('Main') }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to save booking. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.form}>
                <Text style={styles.label}>Service</Text>
                <View style={styles.readOnlyInput}>
                    <Text style={styles.readOnlyText}>{serviceName}</Text>
                </View>

                <Text style={styles.label}>Date</Text>
                <Button
                    title={date.toLocaleDateString()}
                    onPress={() => setShowDatePicker(true)}
                    variant="outline"
                    style={styles.pickerButton}
                />
                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                        minimumDate={new Date()}
                    />
                )}

                <Text style={styles.label}>Time</Text>
                <Button
                    title={time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    onPress={() => setShowTimePicker(true)}
                    variant="outline"
                    style={styles.pickerButton}
                />
                {showTimePicker && (
                    <DateTimePicker
                        value={time}
                        mode="time"
                        display="default"
                        onChange={handleTimeChange}
                    />
                )}

                <Input
                    label="Notes (Optional)"
                    placeholder="Any special requests?"
                    value={notes}
                    onChangeText={setNotes}
                    multiline
                    numberOfLines={3}
                    style={styles.textArea}
                />

                <Button
                    title="Confirm Booking"
                    onPress={handleConfirmBooking}
                    loading={loading}
                    style={styles.confirmButton}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: COLORS.background,
        padding: SPACING.l,
    },
    form: {
        flex: 1,
    },
    label: {
        fontSize: 14,
        color: COLORS.text,
        marginBottom: SPACING.xs,
        fontFamily: FONTS.regular,
    },
    readOnlyInput: {
        backgroundColor: COLORS.border,
        padding: SPACING.m,
        borderRadius: 8,
        marginBottom: SPACING.m,
    },
    readOnlyText: {
        color: COLORS.text,
        fontSize: 16,
        fontFamily: FONTS.regular,
    },
    pickerButton: {
        marginBottom: SPACING.m,
        alignItems: 'flex-start',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    confirmButton: {
        marginTop: SPACING.l,
    },
});

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { SERVICES } from '../constants/data';
import Button from '../components/Button';
import { COLORS, SPACING, FONTS } from '../constants/theme';

type ServiceDetailsRouteProp = RouteProp<RootStackParamList, 'ServiceDetails'>;
type ServiceDetailsNavigationProp = StackNavigationProp<RootStackParamList, 'ServiceDetails'>;

export default function ServiceDetailsScreen() {
    const route = useRoute<ServiceDetailsRouteProp>();
    const navigation = useNavigation<ServiceDetailsNavigationProp>();
    const { serviceId } = route.params;

    const service = SERVICES.find(s => s.id === serviceId);

    if (!service) {
        return (
            <View style={styles.center}>
                <Text>Service not found</Text>
            </View>
        );
    }


    // Navigates to the booking form screen
    const handleBookPress = () => {
        navigation.navigate('BookingForm', {
            serviceId: service.id,
            serviceName: service.name
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.content}>
                <Text style={styles.name}>{service.name}</Text>
                <Text style={styles.price}>{service.price}</Text>
                <Text style={styles.duration}>Duration: {service.duration}</Text>

                <View style={styles.divider} />

                <Text style={styles.descriptionTitle}>Description</Text>
                <Text style={styles.description}>{service.description}</Text>
            </View>

            <View style={styles.footer}>
                <Button title="Book this Service" onPress={handleBookPress} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: COLORS.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: SPACING.l,
        flex: 1,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.s,
        fontFamily: FONTS.bold,
    },
    price: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SPACING.s,
        fontFamily: FONTS.bold,
    },
    duration: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: SPACING.l,
        fontFamily: FONTS.regular,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.m,
    },
    descriptionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.s,
        fontFamily: FONTS.bold,
    },
    description: {
        fontSize: 16,
        color: COLORS.text,
        lineHeight: 24,
        fontFamily: FONTS.regular,
    },
    footer: {
        padding: SPACING.l,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
});

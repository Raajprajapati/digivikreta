import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { SERVICES } from '../constants/data';
import { Service } from '../types';
import { COLORS, SPACING, FONTS } from '../constants/theme';
import Input from '../components/Input';
import { MaterialIcons } from '@expo/vector-icons';

type ServicesListNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

export default function ServicesListScreen() {
    const navigation = useNavigation<ServicesListNavigationProp>();
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredServices, setFilteredServices] = useState<Service[]>(SERVICES);
    const [refreshing, setRefreshing] = useState(false);


    // Search functionality
    useEffect(() => {
        if (searchQuery.trim() === '' || searchQuery.length <= 2) {
            setFilteredServices(SERVICES);
            return;
        }
        const filtered = SERVICES.filter(service =>
            service.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredServices(filtered);
    }, [searchQuery]);

    const handleRefresh = () => {
        setRefreshing(true);
        // Simulate network request
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    };


    // Service card render function
    const renderItem = ({ item }: { item: Service }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ServiceDetails', { serviceId: item.id })}
        >
            <View style={styles.cardTop}>
                <View style={styles.cardHeader}>
                    <Text style={styles.serviceName}>{item.name}</Text>
                    <Text style={styles.price}>₹{item.price}</Text>
                </View>
                <View style={styles.cardFooter}>
                    <Text style={styles.duration}>{item.duration}</Text>
                </View>
            </View>
            <View style={styles.cardBottom}>
                <TouchableOpacity onPress={() => navigation.navigate('ServiceDetails', { serviceId: item.id })} style={[styles.cartButton, styles.viewButton]}>
                    <MaterialIcons name="remove-red-eye" size={16} color={COLORS.primary} />
                    <Text style={{ fontSize: 14, color: COLORS.primary }}>View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('BookingForm', { serviceId: item.id, serviceName: item.name })} style={[styles.cartButton, styles.bookButton]}>
                    <MaterialIcons name="done" size={16} color={COLORS.surface} />
                    <Text style={{ fontSize: 14, color: COLORS.surface }}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Input
                    placeholder="Search services..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    style={styles.searchInput}
                />
            </View>
            <FlatList
                data={filteredServices}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No services found</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    searchContainer: {
        padding: SPACING.m,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    searchInput: {
        marginBottom: 0,
    },
    listContent: {
        padding: SPACING.m,
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: SPACING.s,
        marginBottom: SPACING.m,
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    serviceName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        flex: 1,
        marginRight: SPACING.s,
        fontFamily: FONTS.bold,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.primary,
        fontFamily: FONTS.bold,
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    duration: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontFamily: FONTS.regular,
    },
    emptyState: {
        padding: SPACING.xl,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        fontFamily: FONTS.regular,
    },
    cardTop: {
        marginBottom: SPACING.s,
        padding: SPACING.s,
    },
    cardBottom: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: SPACING.s,
        gap: SPACING.m,
        width: '100%',
    },
    cartButton: {
        borderWidth: 1,
        borderColor: COLORS.primary,
        padding: SPACING.xs,
        paddingHorizontal: SPACING.m,
        borderRadius: 4,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 10
    },
    viewButton: {
        borderColor: COLORS.primary,
    },
    bookButton: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primary,
    },
});

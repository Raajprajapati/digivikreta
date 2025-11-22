import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from '../screens/LoginScreen';
import ServicesListScreen from '../screens/ServicesListScreen';
import BookingsListScreen from '../screens/BookingsListScreen';
import ServiceDetailsScreen from '../screens/ServiceDetailsScreen';
import BookingFormScreen from '../screens/BookingFormScreen';

import { RootStackParamList, MainTabParamList } from './types';
import { COLORS } from '../constants/theme';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'list';

                    if (route.name === 'ServicesList') {
                        iconName = focused ? 'list' : 'list-outline';
                    } else if (route.name === 'BookingsList') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textSecondary,
                headerShown: true,
            })}
        >
            <Tab.Screen
                name="ServicesList"
                component={ServicesListScreen}
                options={{ title: 'Services' }}
            />
            <Tab.Screen
                name="BookingsList"
                component={BookingsListScreen}
                options={{ title: 'My Bookings' }}
            />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen
                    name="ServiceDetails"
                    component={ServiceDetailsScreen}
                    options={{ headerShown: true, title: 'Service Details' }}
                />
                <Stack.Screen
                    name="BookingForm"
                    component={BookingFormScreen}
                    options={{ headerShown: true, title: 'Book Service' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
    Login: undefined;
    Main: undefined; // Tab Navigator
    ServiceDetails: { serviceId: number };
    BookingForm: { serviceId: number; serviceName: string };
};

export type MainTabParamList = {
    ServicesList: undefined;
    BookingsList: undefined;
};

export type ServiceDetailsRouteProp = RouteProp<RootStackParamList, 'ServiceDetails'>;
export type BookingFormRouteProp = RouteProp<RootStackParamList, 'BookingForm'>;

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './src/screens/homepage.jsx';
import LandingPage from './src/screens/landingpage.jsx';
import TicketDetails from './src/screens/ticketdetails.jsx';
import ReservationScreen from './src/screens/reservationscreen.jsx';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Landing" component={LandingPage} />
        <Stack.Screen name="Ticket" component={TicketDetails} />
        <Stack.Screen name="Home" component={HomePage} />
        <Stack.Screen name="Reservation" component={ReservationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

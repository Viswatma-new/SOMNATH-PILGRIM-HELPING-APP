import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './src/screens/homepage.jsx';
import LandingPage from './src/screens/landingpage.jsx';
import TicketDetails from './src/screens/ticketdetails.jsx';
import ReservationScreen from './src/screens/reservationscreen.jsx';
import ParkingScreen from './src/screens/parkingslot.jsx';
import TicketScreen from './src/screens/ticketscreen.jsx';
import MyTicket from './src/screens/myticket.jsx';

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
         <Stack.Screen name="Parking" component={ParkingScreen} options={{ title: 'Parking' }} />
        <Stack.Screen name="ParkingRouteScreen" component={ParkingScreen} options={{ title: 'Parking Route' }} />
      <Stack.Screen
          name="Ticket2"
          component={TicketScreen}
          options={{ title: 'Your Ticket' }}

        /><Stack.Screen 
        name = "MyTicket"
        component={MyTicket}
        options={{ title: 'My Ticket' }}
        />
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ListScreen from '../screens/ListScreen';
import HistoryScreen from '../screens/HistoryScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarShowLabel: true,
                    tabBarActiveTintColor: '#5A4BFF',
                    tabBarInactiveTintColor: '#9CA3AF',
                    tabBarStyle: {
                        height: 64,
                        paddingBottom: 8,
                        paddingTop: 8,
                        backgroundColor: '#fff',
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                        elevation: 8,
                    },
                    tabBarIcon: ({ color }) => {
                        let name = 'home-outline';
                        if (route.name === 'Home') name = 'home-outline';
                        else if (route.name === 'List') name = 'list-outline';
                        else if (route.name === 'History') name = 'calendar-outline';
                        return <Ionicons name={name} size={24} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} options={{
                    headerShown: true,
                    headerTitle: 'Home',
                    headerTitleStyle: { color: '#5A4BFF' },
                    headerTitleAlign: 'center',
                    headerStyle: { backgroundColor: '#fff' },

                }} />
                <Tab.Screen name="List" component={ListScreen} options={{
                    headerShown: true,
                    headerTitle: 'Habits',
                    headerTitleStyle: { color: '#5A4BFF' },
                    headerTitleAlign: 'center',
                    headerStyle: { backgroundColor: '#fff' },

                }} />
                <Tab.Screen name="History" component={HistoryScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}

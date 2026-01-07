import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';


// Import Screens
import Home from './tabs/Home';
import Explore from './tabs/Explore';
import Notification from './tabs/Notification';
import Cart from './tabs/Cart';
import Profile from './tabs/Profile';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import SignInScreen from './screens/SignInScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              const icons = {
                Home: 'home-outline',
                Explore: 'search-outline',
                Notification: 'notifications-outline',
                Cart: 'cart-outline',
                Profile: 'person-outline',
              };
              return <Ionicons name={icons[route.name]} size={size} color={color} />;
            },
            tabBarActiveTintColor: 'blue',
            tabBarInactiveTintColor: 'black',
            tabBarBadge: route.name === 'Cart' ? 3 : undefined,
            headerShown: false,
          })}
        >
          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen name="Explore" component={Explore} />
          <Tab.Screen name="Notification" component={Notification} />
          <Tab.Screen name="Cart" component={Cart} />
          <Tab.Screen name="Profile">
            {(props) => <Profile {...props} setIsLoggedIn={setIsLoggedIn} />}
          </Tab.Screen>
        </Tab.Navigator>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
            </Stack.Screen>
            <Stack.Screen 
            name="SignUp" 
            component={SignUpScreen} 
            options={{ presentation: 'modal', headerShown: false }} 
            />
            <Stack.Screen 
              name="SignIn" 
              options={{ presentation: 'modal', headerShown: false }}
             >
             {(props) => <SignInScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
            </Stack.Screen>

        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

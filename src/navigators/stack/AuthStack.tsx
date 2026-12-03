import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../../screens/WelcomeScreen';
import LoginScreen from '../../screens/LoginScreen';

const AuthStack = () => {

    const Stack = createNativeStackNavigator() 

  return (
    <Stack.Navigator initialRouteName='WelcomePage'>
        <Stack.Screen name='WelcomePage' component={WelcomeScreen} options={{headerShown:false}}/>
        <Stack.Screen name='LoginScreen' component={LoginScreen} options={{headerShown:false}}/>
    </Stack.Navigator>
  )
}

export default AuthStack
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import WelcomeScreen from './src/screens/WelcomeScreen'
import LoginScreen from './src/screens/LoginScreen'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './src/navigators/stack/AuthStack'

const App = () => {
  return (
    <NavigationContainer>
      <AuthStack />
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})















//https://6addea4088bb69bed77f60ec.imgix.net/sandbox/Designer.png
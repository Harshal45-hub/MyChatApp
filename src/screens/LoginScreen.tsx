import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Fonts } from '../styles/fonts'
import LinearGradient from 'react-native-linear-gradient'
import AppLogo from '../components/AppLogo'
import { API_URL } from '../config/variables'
import authServices from '../services/auth.services'
import { postRequest } from '../services/api'
import { Mail, Lock } from 'lucide-react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';


const LoginScreen = ({navigation}:any) => {

  //states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)


  //functions 

  const handleLogin = async (email: string, password: string) => {

    try {
      setLoading(true)
      const firebase = authServices.signUp(email.trim(), password.trim())
      postRequest(`${API_URL}api/v1/auth/userRegistration`, { email: (await firebase).user.email, fid: (await firebase).user.uid })
    } catch (error) {
      throw error
    } finally {
      setLoading(!loading)
      navigation.replace('HomeScreen')
    }

  }


  const handleGoogleSignIn = async () => {

    try {

      setLoading(true)
      const firebase = authServices.continueWithGoogle()
      postRequest(`${API_URL}api/v1/auth/userGoogleSignIn`, { token: (await firebase).token })
      
    } catch (error) {
      throw error
    } finally {
      setLoading(!loading)
      navigation.replace('HomeScreen')
    }

  }

  if (loading) {
    return (
      <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
        <ActivityIndicator size={'large'} color={'#5a677b'}/>
      </View>
    )
  }

  return (
    <LinearGradient
      colors={[
        '#DDF0FF',
        '#EEF7FF',
        '#F9FAFF',
        '#FFFFFF',
      ]}
      locations={[0, 0.35, 0.75, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'space-evenly', paddingTop: '4%', paddingBottom: '4%' }}
    >

      <View style={styles.bubble} />

      <View
        style={styles.logo}
      >
        <AppLogo size={80} />
      </View>

      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Welcome Back</Text>
        <Text style={styles.subHeadingText}>Glad to see you again👋</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Mail size={30} color={'#666'} />
          <TextInput placeholder='Email' placeholderTextColor={'#000000'}
            onChangeText={(text) => setEmail(text)}
            style={styles.inputText}></TextInput>
        </View>
        <View style={styles.subContainer}>
          <Lock size={30} color={'#666'} />
          <TextInput placeholder='password' placeholderTextColor={'#000000'}
            onChangeText={(text) => setPassword(text)}
            secureTextEntry
            style={styles.inputText}></TextInput>
        </View>
      </View>

      <TouchableOpacity style={styles.loginBtn}
        onPress={() => handleLogin(email, password)}
      >
        <Text style={{ color: '#ffffff', fontFamily: Fonts.semiBold, fontSize: 24 }}>Login</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ height: 1, width: '100%', padding: 1, backgroundColor: '#636262', marginRight: '1%' }} />
        <Text>or continue with</Text>
        <View style={{ height: 1, width: '100%', padding: 1, backgroundColor: '#636262', marginLeft: '1%' }} />
      </View>

      <View style={styles.iconBox}>
        <TouchableOpacity onPress={handleGoogleSignIn}>
          <FontAwesomeIcon icon={faGoogle} size={30} color='red' />
        </TouchableOpacity>
      </View>


    </LinearGradient >
  )
}

export default LoginScreen

const styles = StyleSheet.create({

  bubble: {
    position: 'absolute',
    top: -70,
    right: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(120,190,255,0.18)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
  },

  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headingContainer: {
    width: '100%',
    height: '10%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  headingText: {
    fontFamily: Fonts.bold,
    color: '#000000',
    fontSize: 36
  },
  subHeadingText: {
    fontFamily: Fonts.bold,
    fontSize: 14,
    color: '#5a677b'
  },
  container: {
    width: '90%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'space-evenly'
  },
  subContainer: {
    width: '90%',
    height: '25%',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    borderRadius: 30,
    paddingLeft: '3%',
    borderWidth: 2,
    borderColor: '#b3aaaa',
  },
  inputText: {
    color: '#000000',
    fontFamily: Fonts.regular
  },
  iconBox: {
    width: '20%',
    height: '8%',
    borderRadius: 20,
    backgroundColor: '#f3efef',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#b3aaaa',
  },
  loginBtn: {
    width: '80%',
    height: '8%',
    backgroundColor: '#67a1f3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#bce0ec'
  },

})
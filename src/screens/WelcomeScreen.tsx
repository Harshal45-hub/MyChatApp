import { ImageBackground, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, {useEffect} from 'react'
import { Fonts } from '../styles/fonts'
import { welcomeImage } from '../config/variables'
import { useNavigation } from '@react-navigation/native'



const WelcomeScreen = ({navigation}:any) => {

    

    useEffect(() => {
        Image.prefetch(welcomeImage);
    }, []);

    return (
        <ImageBackground
            source={{ uri: welcomeImage }}
            style={{ flex: 1, justifyContent: 'space-between' }}
        >
            <View style={styles.headingContainer}>
                <Text style={styles.headingText}>Welcome to </Text>
                <Text style={styles.chatlyText}>Chatly</Text>
                <Text style={styles.subHeadingText}>Real People. Meaningful</Text>
                <Text style={styles.subHeadingText}>conversations. A brighter you.</Text>
            </View>

            <View style={styles.btnContainer}>

                <TouchableOpacity style={styles.btn}
                onPress={() => navigation.replace('LoginScreen')}
                >
                    <Text style={styles.btnText}>Get Started</Text>
                </TouchableOpacity>


                <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={styles.footerText}>A kinder, clearer, more human way</Text>
                    <Text style={styles.footerText}>to stay connected</Text>
                </View>
            </View>


        </ImageBackground>
    )
}

export default WelcomeScreen

const styles = StyleSheet.create({
    welcomeImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        position: 'absolute'
    },
    headingContainer: {
        width: '100%',
        height: '20%',
        top: '10%',
        justifyContent: 'center',
    },
    headingText: {
        fontFamily: Fonts.bold,
        color: '#183B56',
        fontSize: 32,
        marginLeft: '5%',
    },
    chatlyText: {
        fontSize: 45,
        fontFamily: Fonts.extraBold,
        marginLeft: '5%',
        color: '#183B56'
    },
    subHeadingText: {
        fontFamily: Fonts.regular,
        fontSize: 18,
        marginLeft: '5%',
        color: '#5a677b'
    },
    btnContainer: {
        width: '100%',
        height: '20%',
        bottom: '10%',
        justifyContent: 'space-evenly',
        alignItems: 'center'
    },
    btn: {
        width: '80%',
        height: '40%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 100,
        shadowColor: '#4DA6FF',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.25,
        shadowRadius: 18,
        elevation: 10,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.6)',
    },
    btnText: {
        fontFamily: Fonts.semiBold,
        fontSize: 24,
        color: '#283c5a',
    },
    footerText: {
        fontFamily: Fonts.semiBold,
        fontSize: 16,
        color: '#283c5a'
    }

})
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getRequest } from '../services/api'
import { API_URL } from '../config/variables'

const Contacts = () => {

    console.log('CONTACT COMPONENT RENDERED');

    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(false)

    const getContacts = async() => {
        try {
            setLoading(true)
            const data: any = await getRequest(`${API_URL}api/v1/contact/getContacts`)
            console.log(data)
           setContacts(data.contacts)

        } catch (error) {
            throw error
        }finally{
            setLoading(false)
        }
    }

    useEffect(() => {
        getContacts()
    }, [])



    if(loading){
        return(
            <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
                <ActivityIndicator size={'large'} color={'#5a677b'} />
            </View>
        )
    }

  return (
    <View style={styles.mainContainer}>
        
    </View>
  )
}

export default Contacts

const styles = StyleSheet.create({
    mainContainer:{
        width:'100%',
        backgroundColor:'red'
    }
})
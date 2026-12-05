import { Alert } from "react-native";
import { getAuth } from '@react-native-firebase/auth';


export const postRequest = async (url: string, payload: any) => {

    try {

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        if (!(await response).ok) {
            console.log("error occurred");
        }

        const data = await response.json()

        return data

    } catch (error) {
        console.log(error)
    }
}


export const getRequest = async (url: string) => {

    const currentUser = getAuth().currentUser;

    if (!currentUser) {
        throw new Error('User is not authenticated');
    }

    try {

        // Get Firebase ID Token
        const token = await currentUser.getIdToken(true);

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error fetching data');
        }

        return data;

    } catch (error) {
        throw error;
    }
};
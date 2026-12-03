import { Auth, createUserWithEmailAndPassword, EmailAuthProvider, getAuth, GoogleAuthProvider, signInWithCredential } from "@react-native-firebase/auth";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import Config from "react-native-config";



GoogleSignin.configure({
    webClientId: Config.WEB_CLIENT_ID
})

class authService {

    private auth: Auth

    constructor() {
        this.auth = getAuth()
    }

    async signUp(email: string, password: string) {

        if(email === "" || password === ""){
            console.log("please don't keep it blank")
        }

        try {
            return await createUserWithEmailAndPassword(
                this.auth,
                email,
                password
            )
        } catch (error) {
            throw new Error("User not Found!!!")
        }

    }

    async continueWithGoogle() {

        try {

            console.log(Config.WEB_CLIENT_ID);

            await GoogleSignin.hasPlayServices()

            const result = await GoogleSignin.signIn()

            console.log("SIGN IN RESULT:", result)

            console.log(
                JSON.stringify(result)
            );

            const idToken = result.data?.idToken

            console.log("ID TOKEN:", idToken);
            

            const googleCredentials = GoogleAuthProvider.credential(idToken)

            const firebaseUser = await signInWithCredential(
                this.auth,
                googleCredentials
            )

            console.log(firebaseUser.user.uid);

            const firebaseToken = await firebaseUser.user.getIdToken()

            console.log(firebaseToken);

            return {
                token: firebaseToken,
                user: firebaseUser.user
            }

        } catch (error: any) {
            console.log("GOOGLE SIGN IN ERROR:", error)
            console.log("ERROR MESSAGE:", error.message)
            console.log("ERROR CODE:", error.code)

            throw error
        }

    }

}

export default new authService()
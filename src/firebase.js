
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Import the functions you need from the SDKs you need
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { addDoc, collection, getFirestore } from "firebase/firestore"
import { toast } from "react-toastify";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBy5dQ3BfwEcdMGJR8eYYI-SwBlleGyBeg",
    authDomain: "netflix-clone-b366e.firebaseapp.com",
    projectId: "netflix-clone-b366e",
    storageBucket: "netflix-clone-b366e.firebasestorage.app",
    messagingSenderId: "73845699592",
    appId: "1:73845699592:web:f13842421a938507f74dbd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email
        })
    } catch (error) {
        console.log(error)
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}
const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password)
        toast.success("Logged In successfully")
    }
    catch (error) {
        console.log(error)
        toast.error(error.code.split("/")[1].split("-").join(" "));
        // toast.error(error.code)
        // alert(error)
    }
}

const logout = () => {
    try {
        signOut(auth)
        toast.success("Logged out successfully")
    } catch (error) {
        toast.error(error.message)
    }
}

export { auth, db, login, signup, logout };
import { useState, useEffect } from "react";
import AuthContext from "./AuthContext";
import { auth } from "../firebase.init";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    updateProfile,
    onAuthStateChanged,
    signOut,
    sendPasswordResetEmail,
} from "firebase/auth";
import { toast } from "react-toastify";
import { getJwt } from '../api/getJwt'
import axios from 'axios'


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();

    const signUp = async (
        email,
        password,
        displayName,
        photoURL,
        role = "Worker"
    ) => {
        setLoading(true);
        try {
            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(auth.currentUser, { displayName, photoURL });

            setUser(auth.currentUser);
            await getJwt(email);
            try {
                await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/users`, { email, displayName, photoURL, role: role.toLowerCase() }, { withCredentials: true })
            } catch { }
            toast.success("Account created successfully");
            return result;
        } catch (error) {
            toast.error(error.message);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (email, password) => {
        setLoading(true);
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            await getJwt(email);
            setLoading(false);
            toast.success('Logged in successfully');
            return result;
        }
        catch (error) {
            setLoading(false);
            toast.error(error.message);
            throw error;
        }
    }
    const signInWithGoogle = async () => {
        setLoading(true);
        try {
            const result = await signInWithPopup(auth, googleProvider);
            await axios
                .post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/users`, {
                    email: result.user.email,
                    displayName: result.user.displayName,
                    photoURL: result.user.photoURL,
                    role: 'worker',
                }, { withCredentials: true })
                .catch(() => { /* ignore “already exists” or other errors */ });
            await getJwt(result.user.email);
            setLoading(false);
            toast.success('Logged in with Google successfully');
            return result;
        }
        catch (error) {
            setLoading(false);
            toast.error(error.message);
            throw error;
        }
    }
    const logOut = async () => {
        setLoading(true);
        try {
            const result = await signOut(auth);
            setLoading(false);
            toast.success('Logged out successfully', { toastId: 'logout-success' });
            return result;
        }
        catch (error) {
            setLoading(false);
            toast.error(error.message);
            throw error;
        }
    }
    const updateUserProfile = async (displayName, photoURL) => {
        setLoading(true);
        try {
            const result = await updateProfile(auth.currentUser, { displayName, photoURL });
            setLoading(false);
            toast.success('Profile updated successfully');
            return result;
        }
        catch (error) {
            setLoading(false);
            toast.error(error.message);
            throw error;
        }
    }

    const resetPassword = async (email) => {
        setLoading(true);
        try {
            const result = await sendPasswordResetEmail(auth, email);
            setLoading(false);
            toast.success('Password reset email sent');
            return result;
        }
        catch (error) {
            setLoading(false);
            toast.error(error.message);
            throw error;
        }
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            setLoading(false);

            if (currentUser?.email) {
                await getJwt(currentUser.email);
            }
        });
        return () => unsubscribe();
    }, [])

    const authInfo = {
        user,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        logOut,
        updateUserProfile,
        resetPassword
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProvider;
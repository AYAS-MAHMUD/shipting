
import React, { createContext, useEffect, useState } from 'react'
import { auth } from '../firebase.init'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth'

export const AuthContext = createContext()
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    // console.log(user)
    const [loading,setLoading] =useState(true)
    const registerUser = (email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password);
    }
    const signInuser = (email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password);
    }
    const googleLogin = ()=>{
        setLoading(true)
        return signInWithPopup(auth,googleProvider);
    }
    const logout = ()=>{
        return signOut(auth)
    }
    const authinfo = {
        registerUser,signInuser,googleLogin,user,loading,logout,
    }
    
    useEffect(()=>{
        const unSubscribe =  onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            unSubscribe()
        }
    },[])

  return (
    <AuthContext value={authinfo}>
        {children} 
    </AuthContext>
  )
}

export default AuthProvider
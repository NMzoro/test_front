import { createContext, useEffect, useState } from "react";
import { getUser, login, logout } from "../services/auth";

export const AuthContext = createContext()
export default function AuthProvider({children}){
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true)
    useEffect(()=>{
        const fetchUser = async()=>{
            try{
                const {data} = await getUser()
                setUser(data)
            }catch(error){
                localStorage.removeItem('token')
                setUser(null)
            }finally{
                setLoading(null)
            }     
        }
        if(localStorage.getItem('token')){
            fetchUser()
        }else{
            setLoading(false)
        }
    },[])
    const loginUser = async(credentials)=>{
        const response = await login(credentials)
        localStorage.setItem('token', response.data.token)
        setUser(response.data.user)
        return response.data
    }
    const logoutUser = async()=>{
        try {
            await logout()
        } catch (error) {
            console.error('Logout Failed',error)
        }
        localStorage.removeItem('token')
        setUser(null)
    }
    return(
        <AuthContext.Provider value={{user,loading,loginUser,logoutUser}}>
            {children}
        </AuthContext.Provider>
    )
}
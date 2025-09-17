import axios from "axios"
import { api } from "./api"
const apiSafe = axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL
})
export const login = async(data)=>{ return await api.post('/login',data)}
export const register = async(data)=>{ return await api.post('/register',data)}
export const logout = async()=>{return await api.post('/logout')}
export const getUser = async()=>{return await api.get('/user')}
export const updateUserProfile  = async(data)=>{return await api.put('/update/account',data)}
export const updatePasswordProfile  = async(data)=>{return await api.put('/update/password',data)}
export const resetPassword = async(data)=>{return await apiSafe.post('/reset/password',data)}
export const verifyOTP = async(data)=>{return await apiSafe.post('/verify-otp',data)}
export const changePassword = async(data)=>{return await apiSafe.post('/change-password',data)}
export const connectedDevices = async()=>{return await api.get('/user/devices')}
export const logoutDevice = async(data)=>{return await api.post('/logout-device',data)}
export const logoutAllDevices = async()=>{return await api.delete('/user/devices/logout-all')}
export const deleteAccount = async()=>{return await api.delete('/destroy-account')}
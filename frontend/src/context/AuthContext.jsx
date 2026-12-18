import { createContext, useContext, useEffect, useState } from 'react'
import { api, json } from '../utils/api'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null)
  const [loading,setLoading] = useState(true)
  useEffect(()=>{api('/auth/me').then(r=>setUser(r.user)).catch(()=>{}).finally(()=>setLoading(false))},[])
  const login=async(email,password)=>{try{const r=await api('/auth/login',json('POST',{email,password}));setUser(r.user);return {ok:true,user:r.user}}catch(e){return {ok:false,error:e.message}}}
  const register=async(payload)=>{try{const r=await api('/auth/register',json('POST',payload));setUser(r.user);return {ok:true,user:r.user}}catch(e){return {ok:false,error:e.message}}}
  const logout=async()=>{try {await api('/auth/logout',{method:'POST'});setUser(null)} catch(e){alert(e.message)}}
  const updateProfile=async(patch)=>{const r=await api('/auth/me',json('PATCH',patch));setUser(r.user)}
  const requestReset=async()=>({ok:false,error:'Password reset is not available yet. Contact support.'})
  return <AuthContext.Provider value={{user,loading,isAuthenticated:!!user,isAdmin:user?.role==='admin',login,register,logout,updateProfile,requestReset}}>{children}</AuthContext.Provider>
}
export function useAuth(){const ctx=useContext(AuthContext);if(!ctx)throw new Error('useAuth must be used within AuthProvider');return ctx}

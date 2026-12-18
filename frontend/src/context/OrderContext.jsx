import {createContext,useContext,useEffect,useState} from 'react'
import {useAuth} from './AuthContext'
import {api,json} from '../utils/api'
const OrderContext=createContext(null)
export function OrderProvider({children}){
 const {user}=useAuth();const [orders,setOrders]=useState([]),[customers,setCustomers]=useState([])
 useEffect(()=>{let active=true;setOrders([]);setCustomers([]);if(user){api('/orders').then(v=>{if(active)setOrders(v)}).catch(console.error);if(user.role==='admin')api('/customers').then(v=>{if(active)setCustomers(v)}).catch(console.error)}return()=>{active=false}},[user?.id,user?.role])
 const placeOrder=async payload=>{const order=await api('/orders',json('POST',payload));setOrders(prev=>[order,...prev]);return order}
 const updateStatus=async(id,status)=>{const order=await api(`/orders/${id}`,json('PATCH',{status}));setOrders(prev=>prev.map(o=>o.id===id?order:o))}
 const ordersForUser=()=>orders
 return <OrderContext.Provider value={{orders,customers,placeOrder,updateStatus,ordersForUser}}>{children}</OrderContext.Provider>
}
export function useOrders(){const c=useContext(OrderContext);if(!c)throw new Error('useOrders must be used within OrderProvider');return c}

import { createContext,useContext,useEffect,useState } from 'react'
import { api,json } from '../utils/api'
const CatalogContext=createContext(null)
export function CatalogProvider({children}){
 const [items,setItems]=useState([])
 const [error,setError]=useState('')
 useEffect(()=>{api('/products').then(setItems).catch(e=>setError(e.message))},[])
 const getById=id=>items.find(p=>String(p.id)===String(id))
 const addProduct=async p=>{const next=await api('/products',json('POST',p));setItems(prev=>[next,...prev]);return next}
 const updateProduct=async(id,p)=>{const next=await api(`/products/${id}`,json('PATCH',p));setItems(prev=>prev.map(x=>x.id===id?next:x))}
 const deleteProduct=async id=>{await api(`/products/${id}`,{method:'DELETE'});setItems(prev=>prev.filter(x=>x.id!==id))}
 return <CatalogContext.Provider value={{products:items,getById,addProduct,updateProduct,deleteProduct,error}}>{error&&<div role="alert">Catalogue unavailable: {error}. Start the backend and check your connection.</div>}{children}</CatalogContext.Provider>
}
export function useCatalog(){const c=useContext(CatalogContext);if(!c)throw new Error('useCatalog must be used within CatalogProvider');return c}

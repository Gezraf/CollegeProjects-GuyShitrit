import axios from "axios";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { useCallback } from "react";

// 1- global context
export const DummyJsonContxt = createContext()

//2 - Create Provider (data and functions return Provider)
export function DummyJsonProvider ({children}){
    const {theme} = useTheme()
    const api  = useMemo(()=>axios.create({
        baseURL:"https://dummyjson.com/products",
        timeout:5000
    }),[])
    const [products,setProducts] = useState([])
    const [categories,setCategories] = useState([])
    const getAll =useCallback(()=>{
        api.get('/')
        .then((res)=>setProducts(res.data.products))
    },[])
    const getProductsByCategory = useCallback((category)=>{
        if(category == "none")
            return getAll()
        else
            api.get(`/category/${category}`)
            .then((res)=>setProducts(res.data.products))
    },[])
    useEffect(()=>{
        getAll()
        api.get('/category-list')
        .then((res)=>setCategories(res.data))
    },[])
    return(<DummyJsonContxt.Provider value={{api,products,getAll,categories,getProductsByCategory}}>
        {children}
    </DummyJsonContxt.Provider>)
}

//3 -- custom hook to fetch tools from provider

export function useDummyJson(){return useContext(DummyJsonContxt)}
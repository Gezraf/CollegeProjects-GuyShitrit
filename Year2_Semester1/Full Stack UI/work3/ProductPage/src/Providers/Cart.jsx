import { useContext,createContext, useState, useMemo, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { useCallback } from "react";

//1 golbal context

export const CartContext = createContext()

//2 provider
export function CartProvider({children}){
    const [items,setItems] = useState([])
    // const {theme} = useTheme()
    const addToCart = useCallback((item)=>{
        const itemIndex = items.findIndex((i)=>i.id ==item.id)
        if(itemIndex == -1)
            setItems([
                ...items,
                {
                    ...item,
                    amount:1
                }
        ])
        else{
            setItems(items.map((i)=>{
                if(i.id !=item.id)
                    return i
                else
                return {
                    ...i,
                    amount:i.amount + 1
                }
            }))
        }
    },[])

    const removeFromCart = useCallback( (item) => {
        const itemIndex = items.findIndex((i) => i.id === item.id);
        if (itemIndex === -1) return; // Item not found, do nothing

        const currentItem = items[itemIndex];

        if (currentItem.amount === 1) {
            // Optional: Remove the item entirely if amount drops to 0
            setItems(items.filter((i) => i.id !== item.id));
        } else {
            // Otherwise, decrement the amount by 1
            setItems(
                items.map((i) => {
                    if (i.id !== item.id) return i;
                    return {
                        ...i,
                        amount: i.amount - 1,
                    };
                })
            );
        }
    },[])
    const total = useMemo(()=>{
        console.log("Total with useMemo")
        return items.reduce((sum,item)=>sum+=item.price*item.amount,0)
    },[items])

    const getTotal = ()=>{
        console.log("Calaulate total");
        return items.reduce((sum,item)=>sum+=item.price*item.amount,0)
    }

    // const Total = getTotal()
   
    return (<CartContext.Provider value={{items,addToCart,removeFromCart,total}}>
        {children}
    </CartContext.Provider>)
}

//3 customHook
export function useCart (){return useContext(CartContext)}
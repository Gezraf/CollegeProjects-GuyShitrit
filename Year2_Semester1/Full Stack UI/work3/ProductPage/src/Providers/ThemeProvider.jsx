import { createContext, useContext, useEffect, useState } from "react";

export const ThemeContext = createContext()

export function ThemeProvider ({children}){
    const [theme,setTheme] = useState("light")
    const [style,setStyle] = useState({
        backgroundColor:"white",
        color:'black'
    })
    const toggleTheme = ()=>{
        setTheme(theme=='light'?"dark":'light')
    }

    useEffect(()=>{
        setStyle(theme=='light'?{
        backgroundColor:"white",
        color:'black'
    }:
    {
            backgroundColor:"black",
            color:'white'
        })
    },[theme])

    return(<ThemeContext.Provider value={{theme,toggleTheme,style}}>
        {children}
    </ThemeContext.Provider>)
}



export function useTheme(){return useContext(ThemeContext)}
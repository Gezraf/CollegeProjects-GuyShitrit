import { createContext, useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router";


export const ProfileContext = createContext()


export function ProfileProvider ({children}){
    const navigate = useNavigate()
    const [profile,setProfile] = useState(null)

    const isLogin =useMemo(()=>{
            if(profile == null)
                return false
            else
                return true
    },[profile])

    const updateProfile = (newProfile)=>{
        setProfile(newProfile)
    }
    const logout = ()=>{
        setProfile(null)
        navigate('/login')
    }


    return(<ProfileContext.Provider value={{profile,isLogin,updateProfile,logout}}>
        {children}
    </ProfileContext.Provider>)

}

export function useProfile (){return useContext(ProfileContext)}
import { Button, TextField } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useProfile } from "../Providers/Profile";


export default function Login(){
    const [loginInfo,setLoginInfo] = useState({
        username:"",
        password:""
    })
    const {updateProfile} = useProfile()
    const navigate = useNavigate()
    const [show,setShow] = useState('password')
    const toggleShow = ()=>{
        setShow(show=='password'?'text':'password')
    }
    useEffect(()=>{
        console.log(loginInfo);
    },[loginInfo])

    return(<>
        <h1>Login Page</h1>
        <TextField placeholder="username" onChange={(e)=>{
            setLoginInfo({
                ...loginInfo,
                username:e.target.value
            })
        }}/>
        <TextField placeholder="password" type={show} onChange={(e)=>{
             setLoginInfo({
                ...loginInfo,
                password:e.target.value
            })
        }}/>
        <Button onClick={toggleShow}>Show Password</Button>
        <Button onClick={()=>{
            axios.post('https://dummyjson.com/user/login',loginInfo)
            .then((res)=>{
                console.log(res.data);
                updateProfile(res.data)
                navigate('/')
            })
            .catch((err)=>{
                const {data,status} = err.response
                console.log(data);
                
                alert(data.message)
            })
        }}>Login</Button>
        <Button onClick={()=>{
            navigate('/register')
        }}>Register</Button>
    </>)
}
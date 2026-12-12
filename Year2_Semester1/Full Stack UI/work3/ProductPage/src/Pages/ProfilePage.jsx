import axios from "axios"
import { useEffect, useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useProfile } from "../Providers/Profile"
import { Button, Divider, Paper, Typography } from "@mui/material"
import EmailIcon from "@mui/icons-material/Email"
import PhoneIcon from "@mui/icons-material/Phone"
import HomeIcon from "@mui/icons-material/Home"
import WorkIcon from "@mui/icons-material/Work"
import SchoolIcon from "@mui/icons-material/School"

export default function ProfilePage(){
    const {id} = useParams()
    const [info,setInfo] = useState({})
    const {profile,isLogin} = useProfile() 
    const navigate = useNavigate()

    useEffect(()=>{
        axios.get(`https://dummyjson.com/users/${id}`)
        .then((res)=>{
            setInfo(res.data)
        })
        .catch((err)=>{
            navigate(-1)
        })
    },[id])
    const isMe = useMemo(() => {
        return Boolean(isLogin && profile?.id == id);
    }, [id, profile, isLogin]);
    

    return(<>
        <Typography variant="h1">
            {info.firstName} {info.middleName} {info.lastName}
        </Typography>
        <img src={info.image} style={{width:300,aspectRatio:1}}/>
        <Typography variant="h3">
           Gender:{info.gender}
        </Typography>
        <Typography variant="h4">
            {info.birthDate} (age {info.age})
        </Typography>
        <Paper sx={{p:2,my:2}}>
            <Typography variant="h6">Contact</Typography>
            <Typography><EmailIcon fontSize="small"/> {info.email}</Typography>
            <Typography><PhoneIcon fontSize="small"/> {info.phone}</Typography>
            <Divider sx={{my:1}}/>
            <Typography variant="h6">Address</Typography>
            <Typography>
                <HomeIcon fontSize="small"/> {info.address?.address}, {info.address?.city} {info.address?.postalCode}
            </Typography>
            <Divider sx={{my:1}}/>
            <Typography variant="h6">Work & Education</Typography>
            <Typography>
                <WorkIcon fontSize="small"/> {info.company?.title}, {info.company?.name} ({info.company?.department})
            </Typography>
            <Typography><SchoolIcon fontSize="small"/> {info.university}</Typography>
        </Paper>
        <Button onClick={()=>navigate(-1)}>Back</Button>
        <Button
        onClick={()=>{
            navigate(`/profile/${Number(id)+1}`)
        }}>
            Next 
        </Button>
        {
            isMe
            &&
            (<>
                <Button>Edit</Button>
                <Button>Delete</Button>
            </>)
        }
    </>)
}

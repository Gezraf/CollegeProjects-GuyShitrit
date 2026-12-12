import { Alert, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router";


export default function NotFound(){
    const {pathname} = useLocation()
    const navigate = useNavigate()
    return(<>
        <Alert severity="error">
            Page {pathname} not found 404
        </Alert>
        <Button 
            variant="contained"
            color="error"
        onClick={()=>{
            navigate('/')
        }}>Go To HomePage</Button>
    </>)
}
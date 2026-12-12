import { Route, Routes,Link } from 'react-router'
import './App.css'
import Gallery from './Pages/Gallery.jsx'
import Register from './Pages/Register.jsx'
import Login from './Pages/Login.jsx'
import NotFound from './Pages/NotFound.jsx'
import { Alert, Avatar, Button } from '@mui/material'
import { useProfile } from './Providers/Profile.jsx'
import ProfilePage from './Pages/ProfilePage.jsx'
import ProductPage from './Pages/ProductPage.jsx'
function App() {
  const {isLogin,profile,logout} = useProfile()
  return (
    <>
    <div style={{display:'flex',flexDirection:'row',justifyContent:'space-evenly'}}>
        {
          !isLogin&&<>
              <Link to='/login'>
              <Alert severity='info'>
                    Login
              </Alert>
              
              </Link>
              <Link to='/register'>
              <Alert severity='info'>

              Register
              </Alert>
        </Link>
          </>
        
        }
        <Link to='/'>
            <Alert severity='info'>

            Gallery
            </Alert>
        
        </Link>
        {
          isLogin?
          <div style={{display:'flex',flexDirection:'row',justifyContent:'center'}}>
            <Link to={`/profile/${profile.id}`}>
            <Avatar src={profile.image}/>
            <h3>{profile.firstName}</h3>
            </Link>
            <Button onClick={logout}>logout</Button>
          </div>
          :<></>
        }
    </div>
    <Routes>
      <Route path='/' element={<Gallery/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/profile/:id' element={<ProfilePage/>}/>
      <Route path='/product/:id' element={<ProductPage/>}/>
      <Route path='*' element ={<NotFound/>}/>
    </Routes>
      
    </>
  )
}

export default App

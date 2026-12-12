import { useEffect, useState } from 'react'
import { Select,MenuItem } from '@mui/material'
import '../App.css'
import Product from '../Components/Product.jsx'
import { useTheme } from '../Providers/ThemeProvider.jsx'
import { useDummyJson } from '../Providers/DummyJson.jsx'
import { useCart } from '../Providers/Cart.jsx'
function Gallery() {
  const {products,categories,getProductsByCategory,category} = useDummyJson()
  const {items,total} = useCart()
  const {toggleTheme,theme} = useTheme()
  useEffect(()=>{
    console.log("Theme changed");
    
  },[theme])
  return (
    <>
    <div>
      <Select
       onChange={(e)=>getProductsByCategory(e.target.value)}
       defaultValue={"none"}
      >
          <MenuItem value="none">none</MenuItem>
          {
          categories.map((c)=><MenuItem key={c} value={c}>{c}</MenuItem>)
        }

      </Select>
      <button onClick={toggleTheme}>toggle theme</button>
       <div>
      <h4>Total</h4>
      <h4>{total}</h4>
    </div>
    </div>
    <div style={{display:'flex',flexDirection:'row'}}>

    <div style={{display:'grid',gridTemplateColumns:'auto auto',gap:'5px'}}>

    {products.map((p)=><Product key={p.id} product={p}/>)}
    </div>
   
    </div>
    
    </>
  )
}

export default Gallery

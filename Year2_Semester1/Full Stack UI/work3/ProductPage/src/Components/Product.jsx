import { useTheme } from "../Providers/ThemeProvider.jsx"
import {Button, Rating} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { useCart } from "../Providers/Cart.jsx";
import { Link } from "react-router";
const Product = ({product})=>{
    const {title,price,brand,thumbnail,description,rating,id} = product
    const {addToCart} = useCart()
    const {theme,style} = useTheme()

    return (
    
    <Link 
        to={`/product/${id}`}
        state={{product}}
    >
            <div style={{
                display:'flex',
                flexDirection:'row',
                justifyContent:'space-evenly',
                border:'1px solid black',
                ...style
                }}>

                <div>
                    <h2>{title}</h2>
                    <img style={{width:400,aspectRatio:1}} src={thumbnail}/>
                </div>
                <div>
                    <h4>
                        Price:{price}$
                    </h4>
                    <h6>
                        {description}
                    </h6>
                    <div>
                        <h4>Rating:{rating}</h4>
                        <Rating defaultValue={rating} readOnly precision={0.5}/>
                    </div>
                    <Button 
                    variant="contained" 
                    color="success"
                    endIcon={<AddShoppingCartIcon/>}
                    onClick={()=>{addToCart(product)}}
                    >Buy Now</Button>
                </div>
            </div>
    </Link>
    )
}

export default Product
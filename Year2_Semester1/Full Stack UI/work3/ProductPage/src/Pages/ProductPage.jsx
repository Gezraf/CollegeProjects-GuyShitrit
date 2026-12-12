import { Chip, Rating } from "@mui/material"
import axios from "axios"
import {  useEffect, useMemo, useState } from "react"
import { useLocation, useParams } from "react-router"
import ReviewList from "../Components/ReviewList.jsx"


const ProductPage=()=>{
    const {id} = useParams()
    const {state = null} = useLocation()
    const [Product,setProduct] = useState(state?.product ?? null)
    const [selected,setSelected] = useState(null)
    useEffect(()=>{
        if(Product) return

        axios.get(`https://dummyjson.com/products/${id}`)
        .then((res)=>setProduct(res.data))
        
    },[id,Product])

   

    const currentPrice = useMemo(() => {
        if (!Product) return 0;
        const discounted = Product.price * ((100 - Product.discountPercentage) / 100);
        return discounted.toFixed(2);
    }, [Product]);

    if (!Product) {
        return <p>Loading...</p>;
    }
    const {title,price,discountPercentage,tags,images,thumbnail,rating,description,
        category,brand,sku,stock,availabilityStatus,shippingInformation,warrantyInformation,reviews} = Product
    return (<>
    <h1>{title}</h1>
    <h2 > Price:<s>{price}</s> {currentPrice} (-{discountPercentage}%)</h2>
    <img src={selected ?? images?.[0] ?? thumbnail} width={300}/>
    <div>
        {images?.map((src)=>(
            <img key={src} src={src} width={60} style={{cursor:'pointer'}} onClick={()=>setSelected(src)}/>
        ))}
    </div>
    <Rating defaultValue={rating} readOnly precision={0.1}/>
    <h4>{description}</h4>
    <p>Category: {category} | Brand: {brand} | SKU: {sku}</p>
    <div>
        {tags?.map((t)=><Chip key={t} label={t} size="small"/>)}
    </div>
    <p>Stock: {stock} ({availabilityStatus})</p>
    <p>{shippingInformation}</p>
    <p>{warrantyInformation}</p>
    <ReviewList reviews={reviews}/>
    </>)
}

export default ProductPage

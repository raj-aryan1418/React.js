import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";

export function DataBinding2(){
    const [product, setProduct] = useState({title:"", price:0, image:"", stock:0, discountPercentage:0, rating:{ratings:0, reviews:0, rate:0}})

    function LoadData(){

       axios.get('product.json')

       .then(response=>{

         setProduct(response.data);

       })

    }
    useEffect(()=> {
        LoadData
    })

    return(
    <div className="container-fluid">
        <div className="row mt-3">
            <div className="col-3">
                <img src={product.image}  />
            </div>

            <div className="col-7">

                <div className="fw-bold fs-5">      {product.title}</div>
            
                <div>
                <span className="badge bg-success rounded">{product.rating.rate} <span className="bi bi-star-fill"></span></span>


                <span className="fw-bold mx-2 text-secondry" >{product.rating.ratings.toLocaleString('en-in')} ratings & {product.rating.reviews.toLocaleString('en-in')} reviews</span>

                </div>
                <div>
                <ul className="list-unstyled    mt-3" >
                    {
                        product.features.map(feature=><li className="bi bi-dot my-1" key={feature}>{feature}</li>)
                     }


                </ul>
                </div>

                <div className="fw-bold"> <span className="fs-5 fw-bold text-success ms-3">{product.stock} </span>  Available </div>
            </div>
    


            <div className="col-2">

                <div className="fs-2 fw-bold bi bi-currency-rupee">{product.price.toLocaleString('en-in',{style:'currency', currency:'INR', minimumFractionDigits:0, maximumFractionDigits:0})}</div>

                <div className="fs-4 fw-bold bi bi-percentage  "><span className="bi bi-arrow-right-circle-fill text-danger"> <span className="text-success"> Save </span> </span> {product.discountPercentage} </div>

            </div>
        </div>




    </div>
)
    
}
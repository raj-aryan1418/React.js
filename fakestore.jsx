import { useEffect, useState } from "react";
import axios from "axios";


export function Fakestore(){

    const [products, setProducts] = useState([{id:0,title:"", price:0, image:"", category:"", description:"", rating:{rate:0, count:0}}]);
    const [categories, setCategories] = useState([]);
    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products`)
        .then (response=>
        {
            setProducts(response.data);
        })
    }
    function LoadCategories(){
        axios.get(`https://fakestoreapi.com/products/categories/`)
        .then(response=>{
            setCategories(response.data);
        })
    }




    useEffect(()=>{
        LoadProducts();
        LoadCategories();
})


return(


<div className="container-fluid text-light"  style={{ backgroundColor:"#121212" }}>

    <header className="d-flex justify-content-between align-content-center" style={{ position:"sticky",top:"0px",left:'500px', color: "#ff6900",backgroundColor:"#121212", boxShadow:" 0 10px 10px rgba(220, 105, 0, 0.15)", borderBottom:"2px solid #706363",zIndex:"1000" }}>
   <div>
     <div className="fs-3 fw-bold text-capitalize" > Executive Dashboard </div>
    <span className="text-light mb-2 "> Manage Your Orders </span> 
    
   </div>
      <div>
             <div className=" mt-3">
                 <button className="btn bi bi-search bg-light"></button>
                 <input type="text" placeholder="search: brands, titles" className="form-control" />
            </div>
        </div>

        <div className="mt-3">
            <span className=" text-light fs-4 fw-bold bi bi-cart"></span>
            <span className=" text-light fs-4 fw-bold mx-4 bi bi-person-circle"></span>
            <span className=" text-light fs-4 fw-bold bi bi-cloud-lightning me-3"></span>
        </div>

    </header>

    <div className="row d-flex justify-content-between text-light">
    <div className=" col-2 " style={{ borderRight:"2px solid #706363", height:"90vh", boxShadow:" 10px 0 10px rgba(220, 105, 0, 0.15) ",position:"sticky",top:"70px" }} >
       
        <ul >
        <div> <button className="btn btn-outline-light bi bi-house-heart mt-5 " width="50"> Home </button> </div>
        <div> <button className="btn btn-outline-light bi bi-bag-heart my-3"> Orders  </button>  </div>
        <div> <button className="btn btn-outline-light bi bi-heart"> Favirout </button>  </div>
        <div> <button className="btn btn-outline-light bi bi-gear mt-3"> Setting </button> </div>
        </ul>
      
    </div>
    <div className=" col-10 mt-3 d-flex flex-wrap overflow-auto">
        <div className="mt-2 ms-4 fs-1 fw-bold">Welcome Back, Raj! </div>
        <div className="input-group">
            <div className="card bg-dark text-light m-4 p-3">
                <dl>
                    <dt > Categories  </dt>                       
                        <dd className="mt-3">
                                        {
                                            categories.map(category=>

                                                <div key={category} className="btn btn-outline-info mx-2 bg-dark text-light" ><input type="checkbox" className="form-check-input " /> <label style={{fontSize:'12px'}}>{category.toUpperCase()}</label> </div>

                                            )

                                        }

                                    </dd>
                   
                </dl>

                                   
                {/* <div className="btn btn-outline-info"><input type="checkbox"  placeholder="" /> <span> ALL Products</span></div>
                <div className="btn btn-outline-info my-2"> <input type="checkbox" placeholder="" /> <span> Fashion </span></div>
                <div className="btn btn-outline-info"><input type="checkbox" placeholder="" /> <span> Electronic </span></div>
                <div className="btn btn-outline-info my-2"> <input type="checkbox" placeholder="" /> <span> Jwellry </span></div>
                <div className="btn btn-outline-info"> <input type="checkbox" placeholder="" /> <span> Men's </span></div> */}
            </div>



        </div>

                    <div className="d-flex flex-wrap overflow-auto" >
                    {
                        products.map(product=>
                            <div key={product.id} className="card m-4 p-2" style={{width:"16vw"}}> 
                            
                            <img src= {product.image}  className="card-img-top" height="120" />
                            <div className="card-header">
                                {product.title}

                            </div>
                            <div className="card-body">
                                <dl>
                                    <dt> Price</dt>
                                        <dd>
                                            {product.price}
                                        </dd>

                                        <dt> Rating</dt>
                                        <dd>
                                            {product.rating.rate} <span className="bi bi-star-fill text-success"></span>
                                        </dd>
                                    
                                </dl>
                            </div>
                            <div className="card-footer">
                               <button className="btn w-100 bi bi-cart4" style={{backgroundColor:"#ff6900"}}>Add to Cart</button>

                            </div>
                            
                            
                             </div>
                        )
                    }
                    </div>
       
    </div>


</div>

</div>



)
    




}



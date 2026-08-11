import { useState, useEffect } from "react";
import './mouse-down.css';

export function MouseDown(){

        const[animations, setAnimations]=useState({animationName:'Spin',animationIterationCount:'infinite',animationDuration:'5s', animationTimingFunction:'linear'});
        const [flag, setFlag] =useState({position:'', top:'',left:''});


    function handleMouseDown(){
            setAnimations({animationDuration:'1s', animationIterationCount:'infinite', animationName:'Spin', animationTimingFunction:'linear'})

    }
    function handleMouseUp(){
         setAnimations({animationDuration:'5s', animationIterationCount:'infinite', animationName:'Spin', animationTimingFunction:'linear'})
                

    }
    function handleMouseMove(e){
        setFlag({ position:'fixed', top:e.clientY +'px', left:e.clientX})

    }


    return(

        <div onMouseMove={handleMouseMove} className="d-flex justify-content-center align-item-center" style={{height:'100vh'}}> 
            <img src="fan.png"style={animations} onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}  height="200" width="200" />
            {/* <img src="dark-mahadev-hd.jpg" style={flag} width="50" height="50" /> */}
        </div>
    )
}
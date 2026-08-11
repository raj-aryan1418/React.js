import { useState } from "react";


export function TwoWay(){
    const [uname , setUname] = useState("John")
function NameUpdate(e){
    setUname(e.target.value);

}

    return(
        <div className="container-fluid">
            <h3>Event</h3>
            <input type="text" onChange={NameUpdate}  value={uname} />
            <p > Hello ! {uname} </p>

        </div>
    )
}
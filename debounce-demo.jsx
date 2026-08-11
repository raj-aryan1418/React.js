import { useState  } from "react";


export function DebounceDemo(){
    const [volume, setVolume] = useState('1');
    const [msg, setMsg] = useState('');

        function lavel1(){
            setMsg('Volume 30% Increase');
            setVolume(30);
        }

        function lavel2(){
            setMsg('Volume 70% Increase');
            setVolume(70);
        }

        function lavel3(){
            setMsg('Full Volume');
            setVolume(100);
        }

    function handleVolumeClick(){
    setTimeout(lavel1,4000);
    setTimeout(lavel2,6000);
    setTimeout(lavel3,8000);
    }






    return(
        <div className="container-fluid p-5">
          
            <button className="bi bi-volume-up btn btn-primary" onClick={handleVolumeClick} > </button>
           <div className="w-50">
             <input type="range" className="form-range" value={volume} min={1} max={100} />
           </div>

               <p className="fw-bold fs-4">{msg}</p>
        </div>


    )
}



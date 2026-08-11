import axios from "axios";
import { useState, useEffect } from "react";



export function KeyDemo(){
        const [regExp] = useState(/^(?=.*[A_Z])\w{4,15}$/);
        const [progressWidth, setProgresswidth] = useState({width:''});
        const [progressColor, setProgressColor] = useState('');
        const [msg ,setMsg] = useState('');
        const [users, setUsers] = useState([{user_id:''}]);
        const [userMsg, setUserMsg] =useState('');
        const [errorClass, setErrorClass] = useState(''); 
        const [pan, setPan] =useState('');


        function LoadUsers(){
        axios.get('users.json')
        .then(response=>{
            
            setUsers(response.data)
            })
        }
        
        useEffect(()=>{
            LoadUsers();
            },[])


            function VerifyUsers(e){
            for(var user of users){

            if(user.user_id === e.target.value){

                setUserMsg('User Id Taken - Try Another');
                setErrorClass('text-danger');
                break;

                } else{
                    setUserMsg('User Id Available');
                    setErrorClass('text-success');
                }
            }
        }

        function VerifyPasswoord(e){

            if(e.target.value.match(regExp)){
                setProgresswidth({width:'100%'});
                setProgressColor('bg-success');
                setMsg('Strong Password')
            } else{
               if(e.target.value.length<4){
                setProgresswidth({width:'30%'})
                setProgressColor('bg-danger');
                setMsg('Poor')
               } else {
                setProgressColor('bg-warning');
                setProgresswidth({width:'70%'})
                setMsg('Weak Password')
               }

            }

        }

       

        function handleContextMenu(e){
            document.onContextMenu=function(){
                alert(' Right Click Not Allow ')
                return false;
            }
        }

        function handlePanChange(e){
            setPan(e.target.value)
        }
        function handlePanBlur(){
           setPan(pan.toUpperCase()) 
        }





    return(
            <div onContextMenu={handleContextMenu} className="container-fluid p-3 ">
                <h3>Register Here</h3>
                <dl>
                    <dt>Use Id</dt>
                    <dd><input type="text" className="form-control"  onKeyUp={VerifyUsers}/></dd>
                    <dd className={errorClass}>{userMsg}</dd>
               
               
                    <dt>Password</dt>
                    <dd>
                        <input type="password" className="form-control" onKeyUp={VerifyPasswoord} /></dd>
                    
                    <dd className="progress">
                        <div style={progressWidth} className={`progress-bar ${progressColor} progress-bar-striped progress-bar-animated`}>
                            {msg}
                            </div> 

                    </dd>
                    <dt> Enter Your Pan Number </dt>
                    <dd>
                        <input type="text" className="form-control" value={pan}  onChange={handlePanChange} onBlur={handlePanBlur}/>
                    </dd>

                </dl>
                
            </div>




    )
}
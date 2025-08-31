import { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

function Loading(){

const navigate = useNavigate()
const [uname,setuname] = useState("")
const [pword,setpword] = useState("")

const handleuname = (event) => {
  setuname(event.target.value)
}

const handlepword = (event) => {
  setpword(event.target.value)
}

const check = () => {
  var logindetails = axios.post("https://login-react-backend.onrender.com/login",{"username":uname,"password":pword})
  console.log(logindetails);
  
  logindetails.then(function(data){
    if(data.data === true)
    {
      navigate("/success")
    }
    else{
      navigate("/fail")
    }
  })
}

const handlesignup = () => {
  navigate("/Signup")
}
return(
    <div className="bg-wallpaper bg-cover h-screen flex justify-center items-center  ">

        <div className="relative z-10 bg-white/20 backdrop-blur-2xl p-10 rounded-2xl shadow-2xl 
                flex flex-col items-center gap-5 animate-flipIn" >
            <div className="text-3xl font-bold">
            <h1 className="text-3xl font-bold text-white animate-pulse">Welcome !!!</h1>
        </div>
        <div className="flex flex-col">  
            <input onChange={handleuname} className='border border-black rounded p-2 w-64 focus:outline-none' name="username" placeholder="Username"></input> <br/>
            <input onChange={handlepword} className='border border-black rounded p-2 w-64 focus:outline-none' name="password" placeholder="Password"></input> <br/>
            <button onClick={check} className="bg-gradient-to-r from-green-400 to-blue-500 font-bold text-white p-3 w-72 rounded-lg shadow-lg rounded-xl animate-pulse">Login</button>
        </div> 
        <div className="flex gap-3 font-bold">
            <p>Do you haven't account?</p> 
            <button className="hover:underline cursor-pointer hover:text-blue-800" onClick={handlesignup}>Register</button>
        </div>
        </div>
        
    </div>
)

}

export default Loading
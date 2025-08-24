import React,{useState} from 'react'
import axios from '../../Utils/axiosinstance'
import { Link, useNavigate } from 'react-router-dom'
const Signup = () => {
    const navigate=useNavigate();
    const [userData,setUserData]=useState({
        name:'',
        mobile:'',
        email:'',
        password:'',
        gender:''
    });

    const handleChange=(e)=>{
        setUserData(prev =>({
            ...prev,
            [e.target.name]:e.target.value
        }));
    }

    const registerForm=async (e)=>{
        e.preventDefault();
        try{
            const data=await axios.post('/registerUser',userData);
            if(data.data=='registration successfull'){
                navigate('/login');
            }
            console.log(data);
        }
        catch(err){
            console.log(err);
        }
    }
  return (
    <div className='flex'>
        <div className='w-1/2  h-100 flex items-center justify-center'>
            <div className='h-60 rounded-full w-60 bg-green-500 flex items-center justify-center'>
                <h2 className='font-extrabold text-white text-3xl '>
                    <Link to="/login">Login</Link>
                </h2>
            </div>
        </div>
        <div className='w-1/2  h-100 flex flex-col'>
            <div  className='pt-20 h-20 flex items-center justify-center'>
                <h2 className='text-3xl text-center font-extrabold '>Signup <br/> Bin.verse User Details </h2>
            </div>
            <form onSubmit={registerForm}>
            <div  className=' h-40 mt-25 flex flex-col items-center justify-center'>
                
                    <input type="text" value={userData.name} onChange={handleChange} className='border-2 px-2 rounded-md' placeholder='enter your Name' name='name'/><br />
                <input type="number" value={userData.mobile} onChange={handleChange} className='border-2 px-2 rounded-md' placeholder='enter your Phone' name='mobile'/><br />
                <input type="email" value={userData.email}  className='border-2 px-2 rounded-md' placeholder='enter you Email' onChange={handleChange} name='email'/><br />
                <input type="password" value={userData.password} onChange={handleChange} className='border-2 px-2 rounded-md' placeholder='enter your Password' name='password'/><br/>
                <label>
                    Select Gender :
                    Male <input type="radio" name="gender" value='male' onChange={handleChange}/> &nbsp;
                    Female <input type="radio" name="gender" value='female' onChange={handleChange}/> &nbsp;
                    Other <input type="radio" name="gender" value='other' onChange={handleChange}/>
                </label>
                
            </div>
            <div className=' h-25 mt-15 text-center'>
                <button  className='border-2 px-4 py-2 rounded-full bg-blue-500 text-white font-bold'>Login</button>
                
            </div>
            </form>
        </div>
        
    </div>
  )
}

export default Signup
import React,{useState} from 'react'
import axios from '../../Utils/axiosinstance'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate=useNavigate();
    const [userData,setUserData]=useState({
        email:'',
        password:''
    })
    const [loginMsg,setLoginMsg]=useState('')
    
    const handleChange = (e) => {
    setUserData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

    const handleLogin=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post('/login/user',userData);
            console.log(res);
            setLoginMsg(res.data.message);
            if(res.data.message ==='Login success'){
                navigate('/book');
            }
        }
        catch(err){
            console.log(err);
        }
    }

    const handleAdminLogin=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post('/login/admin',userData);
            console.log(res.data);
            setLoginMsg(res.data);
            if(res.data === "admin login successful"){
                    navigate("/admin");
            }
        }
        catch(err){
            console.log(err);
        }
    }
  return (
    <div className='flex'>
        <div className='w-1/2  h-100 flex flex-col'>
            <form onSubmit={handleLogin}>
            <div id='up' className='pt-20 h-20 flex items-center justify-center'>
                <h2 className='text-3xl text-center font-extrabold'>Bin.verse User Login</h2>
            </div>
            <div id='bet' className=' h-25 mt-25 flex flex-col items-center justify-center'>
                <input type="email" className='border-2 px-2 rounded-md' placeholder='enter you email' name='email' value={userData.email} onChange={handleChange}/><br />
                <input type="password" className='border-2 px-2 rounded-md' placeholder='enter your password'  value={userData.password} name="password"  onChange={handleChange}/>
            </div>
            <div id='dn' className=' h-25 mt-15 text-center'>
                <button className='border-2 px-4 py-2 rounded-full bg-blue-600 text-white font-bold' type='submit'>User Login</button>
                <button className='border-2 px-4 py-2 rounded-full bg-blue-500 text-white font-bold' onClick={handleAdminLogin}>Login as admin</button>
                <h3>{loginMsg}</h3>
            </div>
            </form>
        </div>
        <div className='w-1/2  h-100 flex items-center justify-center'>
            <div className='h-60 rounded-full w-60 bg-green-500 flex items-center justify-center'>
                <h2 className='font-extrabold text-white text-3xl'>
                    <Link to="/signup">Sign Up</Link>
                </h2>
            </div>
        </div>
    </div>
  )
}

export default Login
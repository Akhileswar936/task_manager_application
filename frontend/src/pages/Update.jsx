
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {
    const [name,setName]=useState('');
    const [email,setEmail]=useState('');
    const navigate=useNavigate();
    const {id}=useParams();
         function handler(e)
         {
             e.preventDefault();
             axios.put(`http://localhost:3014/users/${id}`,{name,email}).
             then((data)=>setTimeout(()=>{navigate('/')},100))
             .catch((err)=>console.log(err))
         }
  return (
      <section className='bg-blue-500  w-full min-h-screen  p-4 flex  flex-col justfiy-center items-center gpa-2 '>
              <div className='bg-white/30  m-2 p-6 w-full max-w-md'>
                   <h1 className='text-center'>Enter Details: </h1>
                   <form onSubmit={handler}>
                         <label htmlFor="name">Enter a Name:
                            <input type="text" name="name" id="name" className='border bg-white w-full' onChange={(e)=>setName(e.target.value)} />
                        </label>
                        <label htmlFor="email">Enter a Email:
                            <input type="email" name="email" id="email" className='border bg-white w-full' onChange={(e)=>setEmail(e.target.value)}/>
                        </label>
                        <input type="submit" value="Submit" className='border w-[80%] mt-2 bg-green-600 mx-8' />
                   </form>
              </div>
         </section>
  )
}

export default Update
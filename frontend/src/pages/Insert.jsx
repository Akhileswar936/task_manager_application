


import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Insert = () => {
    const [name,setName]=useState('');
    const [email,setEmail]=useState('');
    const navigate=useNavigate();
         function handler(e)
         {
             e.preventDefault();
             axios.post('http://localhost:3014/create',{name,email}).
             then((data)=>navigate('/'))
             .catch((err)=>console.log(err))
         }
  return (
      <section className='bg-blue-500  w-full min-h-screen  p-4 flex  flex-col justfiy-center items-center gpa-2 '>
              <div className='border  bg-blue-300 p-10 w-full max-w-md'>
                   <h1 className='text-center font-bold'>Enter Details: </h1>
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

export default Insert
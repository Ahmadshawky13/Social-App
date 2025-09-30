import React, { useContext } from 'react'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import * as zod from "zod"
import toast from 'react-hot-toast'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserContext } from '../../Context/UserContext'



const schema = zod.object({
  
  email: zod.string().nonempty("Email is requied").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "email invalid"),
  password: zod.string().nonempty("Password is requied").regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, "password must contain Minimum eight characters, at least one letter, one number and one special character"),
  
})

export default function Login() {

let {getUserData} = useContext(UserContext)
  let navg = useNavigate()
let {handleSubmit, register, formState: {errors} } = useForm({
  resolver: zodResolver(schema)
})
async function handleLogin(value){
 let response = await axios.post("https://linked-posts.routemisr.com/users/signin", value).catch((err)=>{
  toast.error(err.response.data.error)
  console.log(err);
 })
  console.log(response);
  if(response?.data?.message == "success"){
toast.success("login success")
    localStorage.setItem("token",response.data.token)

    getUserData()
  navg(`/`)
  }
}


  return (
    <div>
      
    <h1>Login</h1>

    

<form onSubmit={handleSubmit(handleLogin)} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow-md">

  <div className="mb-5">
    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Your email</label>
    <input {...register("email")} type="email" id="email" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@flowbite.com"  />
    {errors.email && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.email.message} </p>}
  </div>
  
  <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">Your password</label>
    <input type="password" {...register("password")} id="password" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
    {errors.password && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.password.message} </p>}
  </div>


  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center">Login</button>
</form>


    </div>
  )
}

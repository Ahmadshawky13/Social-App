import React from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import * as zod from "zod"
import toast from 'react-hot-toast'



const schema = zod.object({
  name: zod.string().nonempty("Name is requied").max(20, ("max char 20")).min(3, ("min char 3")),
  email: zod.string().nonempty("Email is requied").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "email invalid"),
  password: zod.string().nonempty("Password is requied").regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, "password must contain Minimum eight characters, at least one letter, one number and one special character"),
  rePassword: zod.string().nonempty("rePassword is requied"),
  gender: zod.string().nonempty("gender is required").regex(/^(male|female)$/, "choose from gender"),
  dateOfBirth: zod.coerce.date().refine((val) => {
    let nowDate = new Date().getFullYear()
    let DateOfBirth = val.getFullYear()
    return (nowDate - DateOfBirth) >= 18
  }, "Date of birth invalid")
}).refine((data) => { return data.password == data.rePassword }, {
  message: "password not match confirm passowrd",
  path: ["rePassword"]
})

export default function Register() {
  let navg = useNavigate()
  let { handleSubmit, register, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })

  async function handleRegister(value) {
    let response = await axios.post("https://linked-posts.routemisr.com/users/signup", value).catch((err) => {
      toast.error(err.response.data.error)
      console.log(err)
    })
    console.log(response);
    if (response?.data?.message == "success") {
      toast.success("Account Created!!!!")
      navg(`/login`)
    }
  }


  return (
    <div>

      <h1>Register</h1>



      <form onSubmit={handleSubmit(handleRegister)} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="mb-5">
          <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Your Name</label>
          <input {...register("name")} type="text" id="name" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="Ahmad..." />


          {errors.name && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.name.message} </p>}

        </div>

        <div className="mb-5">
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Your email</label>
          <input {...register("email")} type="email" id="email" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@flowbite.com" />

          {errors.email && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.email.message} </p>}
        </div>

        <div className="mb-5">
          <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">Your password</label>
          <input type="password" {...register("password")} id="password" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />
          {errors.password && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.password.message} </p>}
        </div>

        <div className="mb-5">
          <label htmlFor="rePassword" className="block mb-2 text-sm font-medium text-gray-900">Confirm Password</label>
          <input type="password"  {...register("rePassword")} id="rePassword" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />
          {errors.rePassword && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.rePassword.message} </p>}
        </div>

        <div className="mb-5">
          <label htmlFor="gender" className="block mb-2 text-sm font-medium text-gray-900">Select an option</label>
          <select {...register("gender")} id="gender" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
            <option value="male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.gender.message} </p>}
        </div>

        <div className="mb-5">
          <label htmlFor="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900">Enter Date Of Birth</label>
          <input {...register("dateOfBirth")} type="date" id="dateOfBirth" className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />

          {errors.dateOfBirth && <p class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">{errors.dateOfBirth.message} </p>}
        </div>

        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center">Register</button>
      </form>


    </div>
  )
}

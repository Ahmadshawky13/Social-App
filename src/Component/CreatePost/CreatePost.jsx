import React, { useContext, useRef } from 'react'
import { UserContext } from '../../Context/UserContext'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function CreatePost() {
  let {user} = useContext(UserContext)
  let {handleSubmit, register} = useForm()
  let fileInput = useRef()
 async function handleCreatePost(obj){
   
    let formdata = new FormData()
    formdata.append("body", obj.body)
    formdata.append("image", fileInput.current.files[0])
  let {data} = await axios.post(`https://linked-posts.routemisr.com/posts`, formdata ,{
        headers:{
            token:localStorage.getItem("token")
        }
    })

     if(data.message == `success`)
      toast.success("post Created!")
    setTimeout(() => {
            window.location.reload()    
    }, 900);
  }

  return (
    <form onSubmit={handleSubmit(handleCreatePost)} className='bg-white p-5 rounded-2xl my-5'>
<h2>Post Something</h2>
<div className="flex justify-between items-center p-5">
<img class="w-10 h-10 rounded-full" src={user?.photo} alt={user?.name}/>
<div className='w-3/4'>
            <input {...register("body")} type="text" id="body" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
             focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600
              dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="body"
               required />
        </div>
        <label htmlFor="uploadFile">
            <i class="fa-etch fa-solid fa-camera fa-2x text-blue-500"></i>
        </label>
<input ref={fileInput} type="file" name='' id='uploadFile' hidden />

    </div>
<button type="sumbit" class="w-full focus:outline-none  text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2
 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">Create Post</button>
    </form>
  )
}

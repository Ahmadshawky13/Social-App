import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'

export default function PostsDetails() {
    let {id} = useParams()
    let[post , setPost] = useState(null)

    useEffect(()=>{
        getPostDetails()
    },[])

    async function getPostDetails(){
        let { data } = await axios.get(`https://linked-posts.routemisr.com/posts/${id}` , {
            headers:{
                token:localStorage.getItem("token")
            }
        })
        setPost(data.post)
    }

    return (
      <div className="max-w-2xl mx-auto my-8">
        {post && (
          <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6'>
            <div className="flex items-center gap-4 mb-4">
              <img className="w-10 h-10 rounded-full border" src={post.photo} alt=""/>
              <div>
                <div className='font-semibold text-gray-900'>{post.name}</div>
                <div className="text-xs text-gray-500">{new Date (post.createdAt).toDateString()} • {new Date (post.createdAt).toLocaleTimeString()}</div>
              </div>
            </div>
            <p className='text-gray-700 mb-4'>{post.body}</p>
            {post.image && <img src={post.image} className='w-full rounded-lg border mb-4' alt={post.body} />}
            <div className="flex justify-between items-center text-sm text-gray-600">
              <h2>{post.comments.length} Comments</h2>
            </div>
            {post.comments.map((comment)=>(
              <div key={comment.id} className="bg-gray-100 p-4 rounded-lg mt-4">
                <div className="flex items-center gap-3 mb-2">
                  <img className="w-8 h-8 rounded-full border" src={comment.commentCreator.photo} alt=""/>
                  <div>
                    <div className='font-medium text-gray-900'>{comment.commentCreator.name}</div>
                    <div className="text-xs text-gray-500">{new Date (comment.createdAt).toDateString()} • {new Date (comment.createdAt).toLocaleTimeString()}</div>
                  </div>
                </div>
                <h3 className='text-gray-700'>{comment.content}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
    )
}

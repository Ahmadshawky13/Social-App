import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'
import PostsDetails from './../../PostsDetails/PostsDetails';
import CreatePost from '../../Component/CreatePost/CreatePost';
import PostOption from '../../Component/PostOption/PostOption';
import { UserContext } from '../../Context/UserContext';

export default function Home() {
  let [postsList, setPosts] = useState([])
  let {user} = useContext(UserContext)
  useEffect(()=>{
    getAllPosts()
  },[])
  async function getAllPosts() {
    let  {data} = await axios.get(`https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt`,{
      headers:{
        token:localStorage.getItem("token")
      }
    })
    if(data.message == `success`)
      setPosts(data.posts)
  }


  return (
    <div className="max-w-2xl mx-auto my-8">
{}
<CreatePost/>

      {postsList.map((post)=> {
        let {_id , body, image , user:{name, photo}, createdAt , comments} = post
        let userPostId = post.user._id 
        let userLoginId = user._id
        return (
          <div key={_id} className='bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6'>

         <div className="flex justify-between items-center">
             <div className="flex items-center gap-4 mb-4">
              <img className="w-10 h-10 rounded-full border" src={photo} alt=""/>
              <div>
                <div className='font-semibold text-gray-900'>{name}</div>
                <div className="text-xs text-gray-500">{new Date (createdAt).toDateString()} • {new Date (createdAt).toLocaleTimeString()}</div>
              </div>
            </div>
          {userPostId == userLoginId && <PostOption  postId={_id} />}
            
         </div>

            <p className='text-gray-700 mb-4'>{body}</p>
            {image && <img src={image} className='w-full rounded-lg border mb-4' alt={body} />}
            <div className="flex justify-between items-center text-sm text-gray-600">
              <h2>{comments.length} Comments</h2>
              <Link to={'/postsDetails/'+_id } className='text-blue-600 hover:underline'>See Post Details</Link>
            </div>
            {comments.length > 0 && (
              <div className="bg-gray-100 p-4 rounded-lg mt-4">
                <div className="flex items-center gap-3 mb-2">
                  <img className="w-8 h-8 rounded-full border" src={comments[comments.length-1].commentCreator.photo} alt=""/>
                  <div>
                    <div className='font-medium text-gray-900'>{comments[comments.length-1].commentCreator.name}</div>
                    <div className="text-xs text-gray-500">{new Date (comments[comments.length-1].createdAt).toDateString()} • {new Date (comments[comments.length-1].createdAt).toLocaleTimeString()}</div>
                  </div>
                </div>
                <h3 className='text-gray-700'>{comments[comments.length-1].content}</h3>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './Component/Layout/Layout'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import NotFound from './Component/NotFound/NotFound'
import Home from './Pages/Home/Home';
import { Toaster } from 'react-hot-toast'
import PostsDetails from './PostsDetails/PostsDetails'
import { UserContextProvider } from './Context/UserContext'
import Profile from './Profile/Profile'
import Editprofile from './Editprofile/Editprofile'
import { ProtectedRouting } from './ProtectedRouting/ProtectedRouting'

export default function App() {
  let Routes = createBrowserRouter([
    {
      path:"/" , element:<Layout/>, children: [
        {index:true, element: <ProtectedRouting> <Home/> </ProtectedRouting> },
        {path:"profile", element:<ProtectedRouting> <Profile/> </ProtectedRouting>},
        {path:"editprofile", element:<ProtectedRouting> <Editprofile/> </ProtectedRouting>},
        {path:"postsDetails/:id", element:<ProtectedRouting> <PostsDetails/> </ProtectedRouting>},
        {path:"login", element:<Login/>},
        {path:"register", element:<Register/>},
        {path:"*", element:<NotFound/>}
      ]
    }
  ]
    
  )
  return (
    <>
   <UserContextProvider>
     <RouterProvider router={Routes}/>
    <Toaster/>
   </UserContextProvider>
    </>
  )
}

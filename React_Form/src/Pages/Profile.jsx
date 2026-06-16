
import {  useQueryClient } from "@tanstack/react-query"
import api from "../api/api"



export const Profile = ()=>
{
           
  const queryClient = useQueryClient()

   
       const handleButton = async ()=>{
        console.log(api.defaults.baseURL)
       const user = await queryClient.fetchQuery({
        queryKey:['userProfile'],
        queryFn:()=>api.get('/api/v1/auth/me'),
        staleTime:60000
       })
       console.log(user)
     }

// 
    return(

        <>

        <button onClick={handleButton} className="border p-2 bg-red-700  ml-40">Button</button>
        </>
    )
}
















//-----------------------------react  query - --------------------------


// import { useQuery } from "@tanstack/react-query"
// import api from "../api/api"
// import { useState } from "react"


// export const Profile = ()=>
// {

//   const [count,setCount] = useState(0)
//    const{data,isLoading,error,refetch}  =  useQuery({
//     queryKey:['userProfile'],
//     queryFn:()=>api.get('/api/v1/auth/me'),
//     enabled:false

//    })

//     //    const handleButton = async ()=>{
//     //    const data =  await api.get('/api/v1/auth/me')
//     //    console.log(data)
//     //  }
// console.log(data)

// // 

// if(isLoading) 
// {
//   return <p>your request is Loading</p>
// }

// if(error)
// {
//   return <p>hey there is error</p>
// }


//     return(

//         <>

//         <button onClick={refetch} className="border p-2 bg-red-700  ml-40">Button</button>
//         </>
//     )
// }
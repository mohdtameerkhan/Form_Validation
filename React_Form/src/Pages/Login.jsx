// import { useState } from 'react';
// import {useForm} from 'react-hook-form';
// import {zodResolver} from '@hookform/resolvers/zod'
// import { loginSchema } from '../Layout/Schema/schema';

// import api from '../api/api';

// export const Login = () => {
   
//   const [serverError,setServerError]  = useState('')

//   const{register,handleSubmit,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(loginSchema),defaultValues:{
//     email:'',
//     password:''
//   }})

//     const onSubmit = async (data)=>
//     {
//       setServerError('')
//       try{
//          const response =  await api.post('/api/v1/auth/login',data,{
//           headers:{
//             "Content-Type":'application/json'
//           }
          

//          })
//          const results = await response.data
         

//          console.log(results)
         
//          localStorage.setItem('accessToken', results.data.accessToken)
//          localStorage.setItem('refreshToken',results.data.refreshToken)

         
//       }
//       catch(errors){
//            console.log(errors)
//            setServerError(errors.message)
//       }
      
//     }




//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
//       <form  onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border">
//         <h1 className="text-2xl font-bold text-center mb-6">
//           Login
//         </h1>

//         {/* Email */}
//         <div className="mb-4">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Email Id
//           </label>

//           <input
//             {...register('email')}
//             type='email'
//             placeholder="Type email here"
//             autoComplete='email'
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           {
//             errors.email ? <h2>{errors.email.message}</h2> : ''
//           }
//         </div>

//         {/* Password */}
//         <div className="mb-6">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Password
//           </label>

//           <input
//             {...register('password')}
//             type='password'
//             placeholder="Password"
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />

//           {
//             errors.password ? <h2>{errors.password.message}</h2>: ''
//           }
//         </div>

//         {/* Button */}
//         {serverError ? <h2>{serverError}</h2>: '' }
//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
//         >
//           {isSubmitting
//           ? "Logging in..."
//           : "Login"}
          
//         </button>
//           <button className="b">New User</button>
//       </form>
      
//     </div>
//   );
// };

















































//--------------------------------react hook form ------------------------------------


// import { useState } from 'react';
// import {useForm} from 'react-hook-form';

// export const Login = () => {
  
//   const [serverError,setServerError]  = useState('')

//   const{register,handleSubmit,formState:{errors,isSubmitting}} = useForm({defaultValues:{
//     email:'',
//     password:''
//   }})

//     const onSubmit = async (data)=>
//     {
//       setServerError('')
//       try{
//          const response =  await fetch('http://localhost:4000/api/v1/auth/login',{

//           method:'POST',
//           headers:{ 'Content-Type':'application/json'},
//           body:JSON.stringify(data)
//          })
//          if(!response.ok)
//          {
//           throw new Error('invalid credential')
//          }

//          const results = await response.json()
//          console.log(results)

//       }
//       catch(errors){
//            console.log(errors)
//            setServerError(errors.message)
//       }
      
       
//     }




//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
//       <form  onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border">
//         <h1 className="text-2xl font-bold text-center mb-6">
//           Login
//         </h1>

//         {/* Email */}
//         <div className="mb-4">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Email Id
//           </label>

//           <input
//             {...register('email',{ 
//               required:'email id required',
//               pattern:{value:/^\S+@\S+\.\S+$/, message:'invalid email'} 
//             })}
//             placeholder="Type email here"
//             autoComplete='email'
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           {
//             errors.email ? <h2>{errors.email.message}</h2> : ''
//           }
//         </div>

//         {/* Password */}
//         <div className="mb-6">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Password
//           </label>

//           <input
//             {...register('password',{
//               required:'password is required',
//               minLength:{value:8,message:'password should be minimum 8 character'}
//             })}
            
//             placeholder="Password"
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />

//           {
//             errors.password ? <h2>{errors.password.message}</h2>: ''
//           }
//         </div>

//         {/* Button */}
//         {serverError ? <h2>{serverError}</h2>: '' }
//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
//         >
//           {isSubmitting
//           ? "Logging in..."
//           : "Login"}

//         </button>
//           <button className="b">New User</button>
//       </form>
      
//     </div>
//   );
// };

















































//-----------------------------------------uncontrolled form-----------------------

// import { useRef } from "react";

// export const Login = () => {
  
    
//     const email = useRef(null);
//     const password = useRef(null)


//     const handleSubmit = async (e)=>
//     {
//       e.preventDefault()

//       try{

//          const response = await fetch('http://localhost:4000/api/v1/auth/login',{

//           method:'POST',
//           headers:{ 'Content-Type':'application/json'},
//           body:JSON.stringify(
//             {
//               email:email.current.value,
//               password:password.current.value
//             }
//           )
//          })
         
//          const data = await response.json()

//          console.log(data)
//          if(!data.success)
//          {
//           throw new Error('Incorrect user name or password', )
          
//          }
//         }
//         catch(error){
//             //throw new Error('Error:',error)
//             console.log("Error : ", error.message)
//             alert(error.message)
        
//         }
       
//     }
    
    
   

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
//       <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border">
        
//         <h1 className="text-2xl font-bold text-center mb-6">
//           Login
//         </h1>

//         {/* Email */}
//         <div className="mb-4">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Email Id
//           </label>

//           <input
            
//             ref={email}
//             placeholder="Type email here"
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         {/* Password */}
//         <div className="mb-6">
//           <label className="block mb-2 text-sm font-medium text-gray-700">
//             Password
//           </label>

//           <input
//             type="password"
//              ref={password}
//             placeholder="Password"
//             className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         {/* Button */}
        
//         <button
//           type="submit"
//           className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
//         >
//           Login
//         </button>
//           <button className="b">New User</button>
//       </form>
      
//     </div>
//   );
// };
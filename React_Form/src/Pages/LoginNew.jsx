
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod'
import { loginSchema } from '../Layout/Schema/schema';
import api from '../api/api';
import {  useMutation } from '@tanstack/react-query';
import { queryClient } from '../lib/QueryClinent';


export const LoginNew = () => {
      
    const {mutate,isPending} = useMutation({
        mutationFn:async (userData)=> {
             
          console.log(userData)

            const response =  await api.post('/api/v1/auth/login',userData)
            return response;

        },
        onSuccess:(data)=> {
           queryClient.invalidateQueries({
            queryKey:['userProfile']
            
           })

          localStorage.setItem('accessToken', data.data.data.accessToken)
          localStorage.setItem('refreshToken',data.data.data.refreshToken)

          console.log('user Login:', data)},
        onError:(error)=> console.log(error)
    })

    const{register,handleSubmit,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(loginSchema),defaultValues:{
    email:'',
    password:''
  }})

    const onSubmit = async (data)=>
    {
      mutate(data)
    }





  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <form  onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border">
        <h1 className="text-2xl font-bold text-center mb-6">
          Login
        </h1>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Email Id
          </label>

          <input
            {...register('email')}
            type='email'
            placeholder="Type email here"
            autoComplete='email'
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
          {
            errors.email ? <h2>{errors.email.message}</h2> : ''
          }
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Password
          </label>

          <input
            {...register('password')}
            type='password'
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />

          {
            errors.password ? <h2>{errors.password.message}</h2>: ''
          }
        </div>

        {/* Button */}
        
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
        >
          {isSubmitting
          ? "Logging in..."
          : "Login"}
          
        </button>
          <button className="b">New User</button>
      </form>
      
    </div>
  );
};


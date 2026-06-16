import axios from "axios";




const api =   axios.create({
  baseURL: import.meta.env.VITE_API_URL
});
//--------------------------request intercepters------------------------------
api.interceptors.request.use(
    (config)=> {
         
        const accessToken = localStorage.getItem('accessToken')
        if(accessToken)
        {
            config.headers.Authorization= `Bearer ${accessToken}`

        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    })

    api.interceptors.response.use(
        (response)=> response,
        async (error)=>{
            const originalRequest = error.config
            if(
                error.response?.status === 401 && !originalRequest._retry)
                {
                    originalRequest._retry = true
                
                try {
                     const refreshToken = localStorage.getItem('refreshToken')

                     if (!refreshToken) {
                                   return Promise.reject(error);
                                   }

                     const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/auth/refresh`,{refreshToken})
                     const {accessToken, refreshToken:newRefreshToken} = response.data.data

                     localStorage.setItem('accessToken',accessToken)
                     localStorage.setItem('refreshToken',newRefreshToken)

                     originalRequest.headers.Authorization = `Bearer ${accessToken}`

                     return api(originalRequest)
                     
                     

                } catch (error) {
                     
                    //localStorage.removeItem('accessToken')


                    console.log("Status:", error.response?.status);
                  console.log("URL:", error.config?.url);
                   console.log("Data:", error.response?.data);
                    return Promise.reject(error)
                }
            }

                return Promise.reject(error)
        }
    )
 

 export default api;





import { useContext } from "react"
// import { Login } from "../Pages/Login"
import { SignUp } from "../Pages/SignUp"
import { AuthContext } from "../context/useContext.jsx"
import { LoginNew } from "../Pages/LoginNew.jsx"



export const UserLog = ()=>
{
   const {isLoggedIn} = useContext(AuthContext)
   
    return(
        
        <>
         {
            isLoggedIn ? <LoginNew/>  : <SignUp/>
         }
        </>
    )
}
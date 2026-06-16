

import './App.css'
import { UserLog } from './Layout/UserLog'
import { Profile } from './Pages/Profile'

function App() {

  
  

  return (
    <>
      <header className="bg-linear-to-r from-blue-500 to-indigo-600 text-white py-5 shadow-md">
     <div className="max-w-6xl mx-auto px-4">
    <h1 className="text-3xl font-bold tracking-wide text-center">
      User Login Page
    </h1>
    </div>
</header>
     
      <UserLog/>
      <br /><br /><br /><br /><br />
       <Profile/>

       
    </>
  )
}

export default App

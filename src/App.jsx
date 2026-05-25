
import './App.css'
import Login from './Components/Login'
import Profile from './Components/Profile'
import Usercontextprovider from './Context/Usecontextprovider'

function App() {
  

  return (
    <Usercontextprovider>
     <h1>hii</h1>
     <Login/>
     <Profile/>
    </Usercontextprovider>
  )
}

export default App

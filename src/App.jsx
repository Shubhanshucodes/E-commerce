import './App.css'
import { Route,Routes,BrowserRouter as Router  } from 'react-router-dom'
import Home from './Pages/home'
import Profile from './Pages/profile'
import Product from './Pages/products'
import Productdetails from './Pages/productdetails'
import Login from './Pages/login'

function App() {


  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/products' element={<Product/>}></Route>
        <Route path='/productdetail' element={<Productdetails/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
      </Routes>
    </Router>
    
    </>
  )
}

export default App

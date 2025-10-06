import { useState } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import CreateUser from './Component/CreateUser.jsx'
import UpdateUser from './Component/UpdateUser.jsx'
import Home from './Component/Home.jsx'
function App() {
  return (
    <div>
     <BrowserRouter>
     <Routes>
      <Route exact path='/' element={<Home />}></Route>
      <Route path='/create' element={<CreateUser />}></Route>
      <Route path='/update' element={<UpdateUser />}></Route>
     </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App

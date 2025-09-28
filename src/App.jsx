
import { HomePage } from './pages/home'
import { Checkout } from './pages/Checkout'
import { Orders } from './pages/Orders'
import { Tracking } from './pages/tracking'
import { Routes,Route } from 'react-router'
import './App.css'

function App() {
  return (
    <>
    <Routes>
<Route index element={<HomePage/>}></Route>
<Route path='checkout' element={<Checkout/>}></Route>
<Route path='orders' element={<Orders/>}></Route>
<Route path='tracking' element={<Tracking/>}></Route>
    </Routes>
      
    </>
  )
}

export default App

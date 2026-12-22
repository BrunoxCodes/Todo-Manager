import { Route, Routes } from 'react-router-dom'
import './App.css'
import Register from './components/pages/register'
import LoginForm from './components/pages/loginForm'
import Dashboard from './components/pages/dashboard'
import NotFound from './components/pages/NotFound'


function App() {
  
  return (
    <div className='w-full min-h-screen flex justify-evenly items-center max-lg:w-full max-lg:h-screen max-md:w-full max-md:h-screen'>
      <Routes>
        <Route path='/' element={<LoginForm />}/>
        <Route path='/register' element={<Register />}/>
        <Route path='/loginForm' element={<LoginForm />}/>
        <Route path='/dashboard' element={<Dashboard />}/>
        <Route path="*" element={<NotFound />}/>
      </Routes>
    </div>
  )
}

export default App

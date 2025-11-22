
import { Route, Routes } from 'react-router-dom';
import RegisterPage from './Pages/RegisterPage';
import Login from './Pages/Login';
import VerifyOtpPage from './Pages/VerifyOtp';
import Home from './Pages/Home';
import ResetPassword from './Pages/ResetPassword';




const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<RegisterPage/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/verify-otp"element={<VerifyOtpPage/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route path="/home"element={<Home/>}/>
      </Routes>
    </div>
  )
}

export default App

import React from 'react'
import Frontpage from "./components/Frontpage";


import Navbar from './components/Nav'
import Login from './components/Login'
import { Route, Routes, useLocation } from 'react-router-dom'
import SignUp from './components/SignUp'

import SearchCarousel from './components/SearchCarousel'
import AdminDashboard from './components/AdminDashboard'
import HousesManagement from './components/HouseManagement'
import Rentalpage from './components/Rent';
import AddHouse from './components/AddHouse';
import UserManagement from './components/UserManagement';
import BookingForm from './components/BookingPage';
import AdminBookingManagement from './components/Booking';
import PaymentPage from './components/PaymentPage';


const App = () => {
  
  const location=useLocation();
  const hideNavbarOn=['/','/login','/register','/admindashboard','/housemanagement','/bookingmanagement','/usermanagement','/addhouse','/bookingpage'];
  const shouldShowNavbar=!hideNavbarOn.includes(location.pathname);
  return (

    <div>
      {shouldShowNavbar && <Navbar/>}
      <Routes>
        <Route path='/' element={<Frontpage/>}/>
        <Route path='/register' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/>
          <Route path='/Rentalpage' element={<Rentalpage/>}/>
          <Route path='/search' element={<SearchCarousel/>}/>
          <Route path='/admindashboard' element={<AdminDashboard/>}/>
          <Route path='/housemanagement' element={<HousesManagement/>}/>
          <Route path='/bookingmanagement' element={<AdminBookingManagement/>}/>
          <Route path='/addhouse' element={<AddHouse/>}/>
          <Route path='/usermanagement' element={<UserManagement/>}/>
          <Route path='/bookingpage' element={<BookingForm/>}/>
          <Route path='/payment' element={<PaymentPage/>}/>
          
      </Routes> 
      {/* <Navbar/> */}
       {/* <Frontpage/>  */}
         {/* <Register/>   
         <SignUp/>}*/}
          {/* <RentalPage/>  
          */}
        {/*  */}
        {/* <HousesManagement/> */}
        {/* <BookingsManagement/>
       */}
       {/* <AddHouse/> */}
        
    </div>
  )
}

export default App





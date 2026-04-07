import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import LoginForm from '../modules/auth/Pages/LoginForm';
import RegisterForm from '../modules/auth/Pages/RegisterForm';
import WelcomePage from '../modules/dashboard/Pages/WelcomePage';
import Us from '../modules/Home/pages/Us';
import Home from '../modules/Home/pages/Home';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Us />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/welcome" element={<WelcomePage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
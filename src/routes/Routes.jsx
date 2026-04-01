import React from 'react';
import { Route, Routes as RouterRoutes } from 'react-router';
import Analytics from '../screens/Analytics';
import Crypto from '../screens/Crypto';
import Ecommerece from '../screens/Ecommerece';

const AppRoutes = () => {
  return (
    <RouterRoutes>
      <Route path="/" element={<Analytics />} />
      <Route path="/dashboard-crypto" element={<Crypto />} />
      <Route path="/dashboard-ecommerce" element={<Ecommerece />} />
    </RouterRoutes>
  );
};

export default AppRoutes;

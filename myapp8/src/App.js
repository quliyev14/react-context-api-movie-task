import React from 'react';
import Card from './components/Card/Card';
import { MovieProvider } from './shared/MovieContext';
import { ToastContainer } from 'react-toastify';


export default function App() {
  return (
    <MovieProvider>
      <Card />
      <ToastContainer />
    </MovieProvider>
  );
}
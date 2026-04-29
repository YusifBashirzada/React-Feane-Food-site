import { useState } from 'react'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Discount from './components/DiscountCard';
import Products from './components/Products';
import About from './components/About';
import BookATable from './components/BookATable';
import './App.css'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Discount />
      <Products />
      <About />
      <BookATable />
    </>
  )
}

export default App

import React from 'react';
import './App.css';
import Navbar from './components/navbar';
import CategorySection from './components/categorysection';
import BannerCards from './components/bannercard';
import NewArrivals from './components/newarrival';
import TrendingProducts from './components/Trending products';
import Footer from './components/Footer';


function App() {
  return (
    <div className="App">
      <Navbar/>
      <CategorySection title = 'Category'/>
      <BannerCards/>
      <CategorySection title = 'More Category'/>
      <NewArrivals/>
      <TrendingProducts/>
      <Footer/>


     
  
    </div>
  );
}

export default App;

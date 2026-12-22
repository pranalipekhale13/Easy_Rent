import React from 'react'
import "./Home.css"
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import SubHeading from '../../components/SubHeading/SubHeading';
import Description from '../../components/Description/Description';
import ImgBanner from "./Houses.png";
import {FEATURES } from "../../data";

function Home() {
  return (
    <div >
      <Navbar />
      <img src={ImgBanner} alt="main Banner" className='main-banner'/>
      <h1>Find Your Space. Feel at Home.</h1>
      <SubHeading subheading="Your Perfect Rental Journey Starts Here!"/>
      <Description description="Discover homes that match your dreams and budget.
       Explore verified property listings, compare rental options and connect directly with owners.
        Make your home search easier, faster and smarter with Easy Rent." />
        <button className='btn-explore'>Explore Properties</button>

      <SubHeading subheading="Why Choose Rentora ?"/>
      <Description description="Finding the right home should be an exciting experience, not a stressful task.
       Rentora makes your rental journey simple, smart and convenient. Whether you're looking for a cozy room, a modern apartment or a spacious family home,
        Rentora helps you explore properties that match your lifestyle and budget. With easy property searches, detailed listings and direct owner connections, 
      we bring you one step closer to the place you can call home."/>

      <div className='feature-container'>
      {FEATURES.map(({ title,icon, description }) => (
        <div key={title} className='feature-card'>
          {icon}
          <h3 className='feature-card-title'>{title}</h3>
          <p className='feature-card-description'>{description}</p>
        </div>
      ))}
</div>
      <Footer />
    </div>
  )
}

export default Home;
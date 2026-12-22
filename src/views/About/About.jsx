import "./About.css"
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import SubHeading from '../../components/SubHeading/SubHeading';
import Description from "../../components/Description/Description";
import ImgAbout from "./about-image.jpg";

function About() {
  return (
    <div >
      <Navbar />
     <SubHeading subheading="Find Your Place. Start Your Story."/> 
     <Description description="Welcome to Rentora, your trusted destination for discovering rental properties. We believe finding the right home should be simple, convenient and stress-free.

Rentora is designed to connect property seekers with property owners through an easy-to-use online platform. Whether you are searching for a comfortable room, a modern apartment, a spacious flat or a beautiful bungalow, we help you explore rental options that match your lifestyle and budget.

Our goal is to make the property rental process easier by bringing property information, rental prices, locations and owner contact details together in one place."/>
      <img src={ImgAbout} alt="imgabout" className='imgabout'/>
      <Footer />
    </div>
  )
}

export default About;

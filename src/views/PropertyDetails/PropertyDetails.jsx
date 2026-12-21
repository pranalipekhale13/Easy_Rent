import React, { useEffect } from 'react';
import './PropertyDetails.css'
import { useParams } from 'react-router';
import PROPERTIES from "./../../data";
import RatingView from '../../components/RatingView/RatingView';
import Navbar from '../../components/Navbar/Navbar';
import Footer from "../../components/Footer/Footer";
import {
  Hospital,
  University,
  Plane,
  ShoppingBag,
  TramFront,
  TrainFront,
  Wifi,
  ShieldCheck,
  CarFront,
  Building2,
  Flower2,
  BatteryCharging,
  Trees,
  Flame,
  Dumbbell,
  ArrowUpDown,
  Waves,
} from 'lucide-react';
import SubHeading from '../../components/SubHeading/SubHeading';


function PropertyDetails() {

  const { id } = useParams();
  const propertyDetails = PROPERTIES.find((property) => property.id === id);
useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const NEARBY_PLACES_ICON_MAP = {
    Hospital: <Hospital />,
    SCHOOLS: <University />,
    AIRPORT: <Plane />,
    MALLS: <ShoppingBag />,
    RAILWAY_STATION:<TramFront />,
    METRO_STATION:<TrainFront />, 
  };
  const AMINITY_ICON_MAP = {
    wifi: <Wifi />,
    security: <ShieldCheck />,
    parking: <CarFront />,
    clubhouse: <Building2 />,
    garden: <Flower2 />,
    "power backup": <BatteryCharging />,
    "play area": <Trees />,
    "fire safety": <Flame />,
    gym: <Dumbbell />,
    lift: <ArrowUpDown />,
    "swimming pool": <Waves />,
  };

  if (!propertyDetails) {
    return <h1>Property not found</h1>;
  }

  const { owner, nearby } = propertyDetails;

  return (
    <div>
      <Navbar />
       <div className="property-photo-gallery">
        {propertyDetails.photos.map((photo, index) => (
          <img
            key={photo}
            src={photo}
            alt={`${propertyDetails.title} photo ${index + 1}`}
            className="property-image"
          />
        ))}
      </div>
      <h1>{propertyDetails.title}</h1>
            <div className="property-info">
      <p>Type: {propertyDetails.propertyType}</p>
      <p>Size: {propertyDetails.size}</p>
      <p>Rent: ₹{propertyDetails.rent} / month</p>
      <p>Description: {propertyDetails.description}</p>
      <p>Location: {propertyDetails.area}, {propertyDetails.city}</p>
      </div>
      
      <div>
        <SubHeading subheading="Amenities:" />
        <div className="amenities-container">
        {propertyDetails?.amenities?.map((amenity, index) => {
          return (
            <div key={index} className="amenity-card">
            {AMINITY_ICON_MAP[amenity.toLowerCase()]} {amenity}
            </div>
          );
        })}
        </div>
      </div>
      <div className="nearby-places">
        <SubHeading subheading="Nearby Places:" />
        <div className="nearby-places-grid">
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.Hospital}Hospitals: {nearby.hospitals.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.SCHOOLS}Schools: {nearby.schools.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.AIRPORT}Airport: {nearby.airport}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.MALLS}Malls: {nearby.malls.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.RAILWAY_STATION}Railway: {nearby.railwayStation}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.METRO_STATION}Metro: {nearby.metroStation}</p>
        </div>
      </div>

      <div>
        <SubHeading subheading="What tenants say about this property (Rating:4.4):" />
        {propertyDetails.reviewDetails?.map((review, index) =>{
        return <div key={index} className="review-card">
          <div className="review-card-avatar">
            {review.reviewerName.substring(0, 1).toUpperCase()}
          </div>
          <div>
            <p><RatingView rating={review.rating} /></p>
            <p>{review.comment} - {review.reviewerName}</p>
          </div>
        </div>
    })
  }</div>
  <div>
    <SubHeading subheading="Contact Owner:" />
    <p className="owner-info-text">Owner: <b> {owner.name}</b></p>
      <p className="owner-info-text">Phone: <a href={`tel:${owner.phone}`}>
        {propertyDetails.owner?.phone}</a></p>
      <p className="owner-info-text">Email:
        <a href={`mailto:${owner.email}`}>
        {propertyDetails.owner?.email}</a>
        </p>

  </div>
  <hr />
  <hr/>
  <p>Available: {propertyDetails.available?"Yes":"No"}</p>
  <p> Last updated: {propertyDetails.postedDate}</p>
  <Footer />
  </div>
 ) };

export default PropertyDetails;

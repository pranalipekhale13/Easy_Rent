
import './PropertyDetails.css'
import { useParams } from 'react-router';
import DummyImg from "./house.png";
import PROPERTIES from "./../../data";
import RatingView from '../../components/RatingView/RatingView';
import { Hospital, University, Plane, ShoppingBag, TramFront,TrainFront  } from 'lucide-react';
function PropertyDetails() {

  const { id } = useParams();
  const propertyDetails = PROPERTIES.find((property) => property.id === id);

  const NEARBY_PLACES_ICON_MAP = {
    Hospital: <Hospital />,
    SCHOOLS: <University />,
    AIRPORT: <Plane />,
    MALLS: <ShoppingBag />,
    RAILWAY_STATION:<TramFront />,
    METRO_STATION:<TrainFront />, 
  };
  if (!propertyDetails) {
    return <h1>Property not found</h1>;
  }

  const { owner, nearby, amenities } = propertyDetails;

  return (
    <div>
      <img src={DummyImg} alt="Property" className="property-image" />
      <h1>{propertyDetails.title}</h1>
      <p>Type: {propertyDetails.propertyType}</p>
      <p>Size: {propertyDetails.size}</p>
      <p>Rent: ₹{propertyDetails.rent} / month</p>
      <p>Description: {propertyDetails.description}</p>
      <p>Location: {propertyDetails.area}, {propertyDetails.city}</p>
      <p>Amenities: {amenities.join(', ')}</p>
      <p>Owner: {owner.name}</p>
      <p>Phone: {owner.phone}</p>
      <p>Email: {owner.email}</p>
      <div className="nearby-places">
        <h2>Nearby Places:</h2>
        <div className="nearby-places-grid">
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP .Hospital}Hospitals: {nearby.hospitals.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.SCHOOLS}Schools: {nearby.schools.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.AIRPORT}Airport: {nearby.airport}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.MALLS}Malls: {nearby.malls.join(', ')}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.RAILWAY_STATION}Railway: {nearby.railwayStation}</p>
          <p className="nearby-place">{NEARBY_PLACES_ICON_MAP.METRO_STATION}Metro: {nearby.metroStation}</p>
        </div>
      </div>

      <div>
        <h2>What tenants say about this property (Rating:4.4)</h2>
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
  </div>
 ) };

export default PropertyDetails;

import './PropertyCard.css'
import {LandPlot , Building2,HandCoins} from "lucide-react"
import Button from '../Button/Button';
import RatingView from '../RatingView/RatingView';
import { useNavigate } from 'react-router';

function Propertyinfo({ icon, label }) {
  return (
    <div className="property-info">
      {icon}
      <span className="property-info-label">{label}</span>
    </div>
  );
}


function PropertyCard({ id, title, propertyType, size, rent,rating , photos }) {
  let navigate = useNavigate();
  
  return (
    <div className="property-card">
        <img src={photos[0]} alt="Property" className="property-card-image" />
        <div className="property-card-info">
        <div className="property-card-rating">
          <RatingView rating={rating} />
        </div>
        <h2 className="property-title">{title}</h2>
        <Propertyinfo icon= {<Building2 />} label= {propertyType} />
        <Propertyinfo icon= {<LandPlot />} label= {size}/>
        <Propertyinfo icon= {<HandCoins />} label= {`₹${rent} / month`} />

       <div className='card-actions'>
        <Button title={"View Details"} onClick={() => {
          navigate(`/property/${id}`);
        }} />
       </div>
       </div>
    </div>
  );
}

export default PropertyCard;
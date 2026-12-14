import './Properties.css'
import PROPERTIES from '../../data'
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import { useEffect, useState } from 'react';
import Input from '../../components/Input/Input';
function Properties() {
  const [properties, setProperties] = useState(PROPERTIES);
  const [searchTerm, setSearchTerm] = useState('');

  const [filtereValues, setFiltereValues] = useState({
    city: '',
    propertyType: '',
    area: '',
    size: '',

  });
  const usedOptionValues = []

  useEffect(() => {
    if (searchTerm === '') {
      setProperties(PROPERTIES);
    } else {
      const searchTermLower = searchTerm.toLowerCase();
      const filteredProperties = PROPERTIES.filter((property) => {
        const { title, propertyType, city, area, address } = property;
        return [title, propertyType, city, area, address]
          .some((value) => value?.toLowerCase().includes(searchTermLower));
      });
      setProperties(filteredProperties);
    }
  }, [searchTerm]);
  return (
    <div>
      
      <div className="search-container">
      <Input
        placeholder="Search for properties..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      </div>
      <div className="filter-container">
       <select value={filtereValues.city}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, city: e.target.value })}>
        <option value="">Select City</option>
        {
          PROPERTIES.map((property) => {

            if (usedOptionValues.includes(property.city)) return null;
            usedOptionValues.push(property.city);
            return <option key={property.id} value={property.city}>{property.city}</option>;
          })
        }
        </select>
        <select value={filtereValues.area}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, area: e.target.value })}>
        <option value="">Select Area</option>
        {
          PROPERTIES.map((property) => {
            if (usedOptionValues.includes(property.area)) return null;
            usedOptionValues.push(property.area);
            return <option key={property.id} value={property.area}>{property.area}</option>;
          })
        }
       </select>
        <select value={filtereValues.propertyType}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, propertyType: e.target.value })}>
        <option value="">Select Property Type</option>
        {
          PROPERTIES.map((property) => {
            if (usedOptionValues.includes(property.propertyType)) return null;
            usedOptionValues.push(property.propertyType);
            return <option key={property.id} value={property.propertyType}>{property.propertyType}</option>;
          })
        }
       </select>
        <select value={filtereValues.size}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, size: e.target.value })}>
        <option value="">Select Size</option>
        {
          PROPERTIES.map((property) => {
            if (usedOptionValues.includes(property.size)) return null;
            usedOptionValues.push(property.size);
            return <option key={property.id} value={property.size}>{property.size}</option>;
          })
        }

       </select>
       
      </div>
      <div className="properties-container">
      {properties.map((propertyobj) => {
        const { id, title, propertyType, size, rent, reviewDetails, photos } = propertyobj;

        
        const rating = reviewDetails?.length
          ? reviewDetails.reduce((total, review) => total + review.rating, 0) / reviewDetails.length
          : 0;

        return (
        <PropertyCard
          key={id}
          id={id}
          title={title}
          propertyType={propertyType}
          size={size}
          rent={rent}
          rating={rating}
          photos={photos}
        />
      );
    })}
    </div>
    </div>
  )
}

export default Properties

import './Properties.css'
import PROPERTIES from '../../data'
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import { useEffect, useState } from 'react';
import Input from '../../components/Input/Input';
import Select from '../../components/Select/Select';
import ImgHouse from '../Properties/House_searching.png'
import Navbar from '../../components/Navbar/Navbar';
import Footer from "../../components/Footer/Footer";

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

  const displayedProperties = properties.filter((property) => {
    const { city, propertyType, size } = filtereValues;
    if (city && property.city !== city) return false;
    if (propertyType && property.propertyType !== propertyType) return false;
    if (size && property.size !== size) return false;
    return true;
  });

  return (
    <div>
      <Navbar />
      <div className="search-container">
      <Input
        placeholder="Search for properties..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      </div>

      <div className="filter-container">
       <Select
        value={filtereValues.city}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, city: e.target.value })
      }
      options={PROPERTIES.map((property) => property.city)}
      label="city"
       />
        <Select value={filtereValues.propertyType}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, propertyType: e.target.value })
       }
       label="propertyType"
       options={PROPERTIES.map((property) => property.propertyType)}
         />
        <Select  value={filtereValues.size}
       onChange={(e) => 
       setFiltereValues({ ...filtereValues, size: e.target.value })
       }
       label="size"
       options={PROPERTIES.map((property) => property.size)}
        />
      </div>

      <div className="properties-container">
      {displayedProperties.map((propertyobj) => {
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
    {displayedProperties.length === 0 ? (
      <div className="no-result-container">
      <img src={ImgHouse} alt="No properties found" className="no-result-image" />
       <h1 className="no-result-title">No properties found</h1>
      <p className="no-result-message">Don't lose hope! Try adjusting your search criteria to find the perfect property for you.
      <br/>
      In {filtereValues.city} there are currently no properties for {""}{filtereValues.propertyType} of size {filtereValues.size}. please try searching in a different city or adjusting the filters to find available properties.
      </p>

      </div>
    ) : null}
    <Footer />
    </div>
  )
}

export default Properties

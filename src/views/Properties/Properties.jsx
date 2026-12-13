import './Properties.css'
import PROPERTIES from '../../data'
import PropertyCard from '../../components/PropertyCard/PropertyCard';

function Properties() {
  return (
    <div>
      <h1>Properties Page</h1>
      <div className="properties-container">
      {PROPERTIES.map((propertyobj) => {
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

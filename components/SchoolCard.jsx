// components/SchoolCard.jsx
import React from 'react';

const SchoolCard = ({ school }) => {
  const imageUrl = school.image ? `/schoolImages/${school.image}` : 'placeholder.jpg'; // Path to image

  return (
    // Card structure for e-commerce look
    <div className="border rounded-lg shadow-lg overflow-hidden transition duration-300 hover:shadow-xl">
      
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
        
        <img
          src={imageUrl}
          alt={school.name}
          className="w-full h-full object-cover"
        />
       
      </div>

     
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{school.name}</h3>
        <p className="text-gray-600 text-sm mb-1 line-clamp-1">{school.address}</p>
        <p className="text-gray-800 font-medium">{school.city}</p>
      </div>
    </div>
  );
};

export default SchoolCard;
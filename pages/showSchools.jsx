// pages/showSchools.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SchoolCard from '../components/SchoolCard';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        // GET request to fetch school list
        const response = await axios.get('/api/schools');
        setSchools(response.data.schools); // Assumes API returns { schools: [...] }
      } catch (error) {
        console.error('Error fetching schools:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSchools();
  }, []);

  if (isLoading) {
    return <div className="p-4 text-center">Loading schools...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Find Your School</h1>
      
      {schools.length === 0 ? (
        <p className="text-center text-gray-500">No schools found in the database.</p>
      ) : (
       
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      )}
    </div>
  );
}

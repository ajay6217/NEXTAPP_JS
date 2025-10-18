import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';

// --- Schema for Validation ---
const schema = yup.object().shape({
  name: yup.string().required('School name is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  contact: yup.number().typeError('Contact must be a number').positive('Must be positive').required('Contact is required'),
  email_id: yup.string().email('Invalid email format').required('Email is required'),
  image: yup.mixed().required('School image is required'), // Validation for the file input
});

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const formData = new FormData();
    // Append text fields
    Object.keys(data).forEach(key => {
        if (key !== 'image') {
            formData.append(key, data[key]);
        }
    });
    // Append the file
    formData.append('image', data.image[0]);

    try {
      // POST data to the Next.js API route
      const response = await axios.post('/api/schools', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('School added successfully!');
      reset(); // Clear the form
    } catch (error) {
      console.error('Error adding school:', error);
      alert('Failed to add school.');
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Add New School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      
        <div className="flex flex-col">
          <label htmlFor="name" className="mb-1 font-medium">School Name</label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className={`p-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

       
        <div className="flex flex-col">
          <label htmlFor="address" className="mb-1 font-medium">Address</label>
          <textarea
            id="address"
            {...register('address')}
            className={`p-2 border rounded resize-none ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="city" className="mb-1 font-medium">City</label>
            <input
              id="city"
              type="text"
              {...register('city')}
              className={`p-2 border rounded ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="state" className="mb-1 font-medium">State</label>
            <input
              id="state"
              type="text"
              {...register('state')}
              className={`p-2 border rounded ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>}
          </div>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="contact" className="mb-1 font-medium">Contact Number</label>
            <input
              id="contact"
              type="number"
              {...register('contact')}
              className={`p-2 border rounded ${errors.contact ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="email_id" className="mb-1 font-medium">Email ID</label>
            <input
              id="email_id"
              type="email"
              {...register('email_id')}
              className={`p-2 border rounded ${errors.email_id ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.email_id && <p className="text-red-500 text-sm mt-1">{errors.email_id.message}</p>}
          </div>
        </div>

        
        <div className="flex flex-col">
          <label htmlFor="image" className="mb-1 font-medium">School Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            {...register('image')}
            className={`p-2 border rounded ${errors.image ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 disabled:opacity-50 transition duration-150"
        >
          {isSubmitting ? 'Adding...' : 'Add School'}
        </button>
      </form>
    </div>
  );
}

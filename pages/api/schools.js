// pages/api/schools.js (Conceptual Server-Side File)

// Import formidable for file handling
import formidable from 'formidable';
import path from 'path';
import fs from 'fs';
// Import your MySQL connection module
// import db from '../../lib/db'; 

// Disable Next.js default body parser for file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  // Define the directory where images will be saved
  const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');

  // Ensure the upload directory exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // --- 🅰️ Handle POST Request (Add School) ---
  if (req.method === 'POST') {
    const form = formidable({
      uploadDir: uploadDir,
      keepExtensions: true,
      maxFileSize: 5 * 1024 * 1024, // 5MB limit
    });

    try {
      const [fields, files] = await form.parse(req);
      
      const imageFile = files.image ? files.image[0] : null;
      if (!imageFile) {
        return res.status(400).json({ message: 'Image file is required.' });
      }

      // 1. Get the new filename
      const imageFileName = imageFile.newFilename; // formidable provides a unique name
      
      // 2. Prepare data for MySQL
      const schoolData = {
        name: fields.name?.[0],
        address: fields.address?.[0],
        city: fields.city?.[0],
        state: fields.state?.[0],
        contact: fields.contact?.[0],
        email_id: fields.email_id?.[0],
        image: imageFileName, // Store the filename in the database
      };
      
      // --- Execute MySQL Insertion (Placeholder) ---
      // const [result] = await db.query(
      //   'INSERT INTO schools SET ?', 
      //   schoolData
      // );

      return res.status(201).json({ 
        message: 'School added successfully!', 
        data: schoolData 
      });

    } catch (error) {
      console.error('File upload/database error:', error);
      return res.status(500).json({ message: 'Failed to process school data.', error: error.message });
    }
  }

  // --- 🅱️ Handle GET Request (List Schools) ---
  if (req.method === 'GET') {
    try {
      // --- Execute MySQL Query (Placeholder) ---
      // const [rows] = await db.query('SELECT id, name, address, city, image FROM schools');
      
      // Placeholder data for testing without a database connection:
      const rows = [
        { id: 1, name: 'The Global School of Excellence', address: '123 Park Avenue', city: 'Mumbai', image: 'example1.jpg' },
        { id: 2, name: 'Future Leaders Academy', address: '45 Lake View Road', city: 'Delhi', image: 'example2.png' },
      ];

      return res.status(200).json({ schools: rows });

    } catch (error) {
      console.error('Database query error:', error);
      return res.status(500).json({ message: 'Failed to fetch schools list.', error: error.message });
    }
  }

  
  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
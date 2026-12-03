import { useState } from 'react';
import axios from 'axios';

export default function ImageUploadPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    const res = await axios.post('http://localhost:5000/api/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setUploadedUrl(res.data.imageUrl);
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px' }}>
      <h2>Multer Image Upload & Preview</h2>
      <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {preview && (
          <div>
            <p>Local Preview:</p>
            <img src={preview} alt="Preview" style={{ maxWidth: '250px', borderRadius: '8px' }} />
          </div>
        )}
        <button type="submit" style={{ padding: '10px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px' }}>
          Upload to Server
        </button>
      </form>
      {uploadedUrl && (
        <div style={{ marginTop: '20px' }}>
          <p style={{ color: 'green' }}>Uploaded Successfully! Server Image:</p>
          <img src={uploadedUrl} alt="Uploaded" style={{ maxWidth: '250px', borderRadius: '8px' }} />
        </div>
      )}
    </div>
  );
}

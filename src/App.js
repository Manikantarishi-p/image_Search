import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [images, setImages] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`http://localhost:8080/api/imagesearch?query=${searchQuery}`);
      setImages(response.data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  return (
    <div className="App">
      <h1>Image Search</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for images"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <div className="images">
        {images.length > 0 ? (
          images.map((image, index) => (
            <div key={index}>
              <img src={image.url} alt={image.name} />
              <p>{image.name}</p>
            </div>
          ))
        ) : (
          <p>No images found</p>
        )}
      </div>
    </div>
  );
}

export default App;

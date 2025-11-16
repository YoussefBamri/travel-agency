import React, { useState, useEffect } from "react";

const GetImage = ({ imageName , className}) => {
  const [imageUrl, setImageUrl] = useState("");



  useEffect(() => {
    // Fetch the image from the backend
    fetch(`http://localhost:4120/home/getImage?name=${imageName}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch image");
        }
        return response.blob(); // Convert the response to a Blob
      })
      .then((blob) => {
        // Create a URL for the Blob
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
      })
      .catch((error) => {
        console.error("Error fetching image:", error);
      });
  }, [imageName]);

  return (
    <div>
      {imageUrl ? (
        <img src={imageUrl} alt="Hotel" className={className} />
      ) : (
        <p>Loading image...</p>
      )}
    </div>
  );
};

export default GetImage;
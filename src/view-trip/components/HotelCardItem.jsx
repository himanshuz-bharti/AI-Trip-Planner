import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

function HotelCardItem({ hotel }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    hotel && GetPlacePhoto();
  }, [hotel]);

  const GetPlacePhoto = async () => {
    try {
      const data = { textQuery: hotel?.hotelName };
      const resp = await GetPlaceDetails(data);
      const photoName = resp.data.places[0]?.photos?.[3]?.name;
      if (photoName) {
        const PhotoUrl = PHOTO_REF_URL.replace('{NAME}', photoName);
        setPhotoUrl(PhotoUrl);
      }
    } catch (err) {
      console.error("Error fetching photo:", err);
    }
  };

  return (
    <Link
      to={`https://www.google.com/maps/search/?api=1&query=${hotel.HotelName},${hotel?.HotelAddress}`}
      target="_blank"
    >
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-pointer overflow-hidden">
        {/* Image */}
        <img
          src={photoUrl ? photoUrl : '/placeholder.jpg'}
          className="h-48 w-full object-cover rounded-t-2xl"
          alt={hotel?.HotelName}
        />

        {/* Content */}
        <div className="p-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <h2 className="font-semibold text-lg text-gray-900 dark:text-white truncate">
            {hotel?.HotelName}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
            📍 <span className="ml-1">{hotel?.HotelAddress}</span>
          </p>
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm font-medium  text-green-700  dark:text-green-200 px-2 py-1 rounded-full">
              💰 {hotel?.PricePerNight}
            </span>
            <span className="text-sm font-medium  text-yellow-700  dark:text-yellow-200 px-2 py-1 rounded-full">
              ⭐ {hotel?.Rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default HotelCardItem;
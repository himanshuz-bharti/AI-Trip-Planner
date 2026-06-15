import React from 'react'

import PlaceCardItem from './PlaceCardItem'

function PlacesToVisit({ trip }) {
  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow-md">
      <h2 className="font-bold text-lg text-gray-800 mb-4">Places to Visit</h2>
      <div className="space-y-6">
        {trip.tripData?.Itinerary.map((item, index) => (
          <div key={index} className="mt-5">
            <h2 className="font-medium text-lg text-gray-700 mb-3">{item.Day}</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {item.Plan.map((place, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
                  <h2 className="font-medium text-sm text-orange-600 mb-2">{place.BestTimeToVisit}</h2>
                  <PlaceCardItem place={place} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PlacesToVisit
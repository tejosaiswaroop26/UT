"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [name, setName] = useState("");
  const [foodType, setFoodType] = useState("");
  const [locationGroup, setLocationGroup] = useState("");
  const [mapLink, setMapLink] = useState("");
  const [rating, setRating] = useState(5);

  // Filter states
  const [filterLocation, setFilterLocation] = useState("All");
  const [filterFood, setFilterFood] = useState("All");

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const res = await fetch("/api/places");
      if (res.ok) {
        const data = await res.json();
        setPlaces(data);
      }
    } catch (error) {
      console.error("Failed to fetch places", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newPlace = { name, foodType, locationGroup, mapLink, rating };

    try {
      const res = await fetch("/api/places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPlace),
      });
      if (res.ok) {
        const savedPlace = await res.json();
        setPlaces([savedPlace, ...places]);
        // Reset form
        setName(""); setFoodType(""); setLocationGroup(""); setMapLink(""); setRating(5);
      }
    } catch (error) {
      console.error("Failed to add place", error);
    }
  };

  // Derive unique categories dynamically for dropdowns
  const uniqueLocations = ["All", ...Array.from(new Set(places.map(p => p.locationGroup)))];
  const uniqueFoods = ["All", ...Array.from(new Set(places.map(p => p.foodType)))];

  const filteredPlaces = places.filter(place => {
    const matchLocation = filterLocation === "All" || place.locationGroup === filterLocation;
    const matchFood = filterFood === "All" || place.foodType === filterFood;
    return matchLocation && matchFood;
  });

  return (
    <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 p-4 sm:p-8">
      
      {/* Left Column: Input Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-[#E8E2D2] md:col-span-1 h-fit">
        <h1 className="text-2xl font-bold mb-6 text-[#DDAF66]">Add New Place</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#3B4255]">Name</label>
            <input required value={name} onChange={(e)=>setName(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#DDAF66] focus:ring-1 focus:ring-[#DDAF66] transition-colors" 
              placeholder="e.g. Bawarchi" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#3B4255]">Food Type</label>
            <input required value={foodType} onChange={(e)=>setFoodType(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#DDAF66] focus:ring-1 focus:ring-[#DDAF66] transition-colors" 
              placeholder="e.g. Biryani" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#3B4255]">Location Area</label>
            <input required value={locationGroup} onChange={(e)=>setLocationGroup(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#DDAF66] focus:ring-1 focus:ring-[#DDAF66] transition-colors" 
              placeholder="e.g. Jubilee Hills" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#3B4255]">Map Link</label>
            <input type="url" value={mapLink} onChange={(e)=>setMapLink(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#DDAF66] focus:ring-1 focus:ring-[#DDAF66] transition-colors" 
              placeholder="https://maps.google.com/..." />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#3B4255]">Rating (1-5)</label>
            <input type="number" min="1" max="5" required value={rating} onChange={(e)=>setRating(Number(e.target.value))} 
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#DDAF66] focus:ring-1 focus:ring-[#DDAF66] transition-colors" />
          </div>
          <button type="submit" className="w-full bg-[#3B4255] text-white font-bold py-2.5 rounded hover:bg-[#DDAF66] transition-colors mt-2">
            Save Place
          </button>
        </form>
      </div>

      {/* Right Column: Filters & List */}
      <div className="md:col-span-2">
        <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-[#E8E2D2]">
          <div className="flex-1">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Filter by Location</label>
            <select value={filterLocation} onChange={(e)=>setFilterLocation(e.target.value)} className="w-full p-2 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-[#DDAF66]">
              {uniqueLocations.map((loc: any) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Filter by Food</label>
            <select value={filterFood} onChange={(e)=>setFilterFood(e.target.value)} className="w-full p-2 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-[#DDAF66]">
              {uniqueFoods.map((food: any) => <option key={food} value={food}>{food}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 mt-10 font-semibold">Loading data...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredPlaces.map((place: any) => (
              <div key={place._id} className="bg-white p-5 rounded-xl shadow-sm border border-[#E8E2D2] flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-[#3B4255]">{place.name}</h2>
                    <span className="bg-[#DDAF66] text-white text-xs font-bold px-2 py-1 rounded">
                      {place.rating} / 5 ⭐
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">🍲 {place.foodType}</p>
                  <p className="text-sm text-gray-500 mb-4">📍 {place.locationGroup}</p>
                </div>
                {place.mapLink && (
                  <a href={place.mapLink} target="_blank" rel="noreferrer" className="text-sm text-[#DDAF66] hover:text-yellow-600 font-bold underline">
                    Open in Maps
                  </a>
                )}
              </div>
            ))}
            {filteredPlaces.length === 0 && (
              <p className="text-gray-500 col-span-full text-center py-8">No places found. Time to go exploring!</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
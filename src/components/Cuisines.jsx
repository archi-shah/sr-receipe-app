import React, { useEffect, useState } from 'react';
import { receipes } from '../components/receipesdata';
import { Link } from 'react-router';

export default function Cuisines() {
  let distintCusines = [];
  const [cuisineUI, setcuisineUI] = useState();

  useEffect(() => {
    receipes.map((r) => {
      if (distintCusines.findIndex((c) => c.cuisine === r.cuisine) === -1) {
        distintCusines.push({ cuisine: r.cuisine, cimg: r.image });
      }
    });

    let i = distintCusines.map((dc) => (
      <div
        key={dc.cuisine}
        className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-400 transform hover:scale-105 border border-amber-300 flex flex-col items-center p-6 w-60 cursor-pointer hover:bg-amber-50"
      >
        <img
          src={dc.cimg}
          className="w-44 h-44 object-cover rounded-full border-4 border-orange-400 shadow-md mb-4 transition-transform duration-400 hover:scale-105 hover:rotate-2"
          alt={dc.cuisine}
        />

        <h2 className="text-2xl font-normal text-gray-800 mb-3 tracking-wide">
          {dc.cuisine}
        </h2>

        <Link
          to={"/Receipes/" + dc.cuisine}
          className="bg-amber-400 text-white px-4 py-2 rounded-md shadow-sm hover:bg-amber-500 transition-colors duration-300 font-medium"
        >
          View Recipes
        </Link>
      </div>
    ));

    setcuisineUI(i);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-10 bg-gradient-to-br from-white via-orange-50 to-white min-h-screen">
      <h1 className="text-3xl font-semibold text-center text-orange-600 mb-10 tracking-wide">
        Explore World Cuisines
      </h1>
      <div className="flex flex-wrap gap-8 justify-center">{cuisineUI}</div>
    </div>
  );
}

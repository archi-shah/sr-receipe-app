import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { receipes } from '../components/receipesdata';

export default function Receipes() {
  let params = useParams();
  let cuisine = params.cuisine;

  const [receipesUI, setreceipesUI] = useState();

  useEffect(() => {
    let receipeByCuisine = receipes;
    if (cuisine !== undefined) {
      receipeByCuisine = receipes.filter((e) => e.cuisine === cuisine);
    }

    let t = receipeByCuisine.map((r) => {
      return (
        <div
          key={r.id}
          className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 w-64 hover:shadow-2xl transition-shadow duration-300"
        >
          <img
            src={r.image}
            alt={r.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-orange-600 mb-1">{r.name}</h3>
          <p className="text-gray-600 mb-1">Difficulty Level: <span className="font-medium">{r.difficulty}</span></p>
          <p className="text-gray-600 mb-4">Type: <span className="font-medium">{r.mealType}</span></p>
          <Link
            to={'/FullReceipe/' + r.id}
            className="inline-block bg-gradient-to-r from-orange-400 to-amber-500 text-white px-6 py-2 rounded-lg shadow-md hover:from-orange-500 hover:to-amber-600 transition-transform duration-300 transform hover:scale-105"
          >
            View Full Recipe
          </Link>
        </div>
      );
    });

    setreceipesUI(t);
  }, [cuisine]);

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-center text-orange-600 mb-10">
        {cuisine ? `${cuisine} Recipes` : 'All Recipes'}
      </h1>
      <div className="flex flex-wrap gap-8 justify-center">{receipesUI}</div>
    </div>
  );
}

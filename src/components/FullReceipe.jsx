import React from 'react';
import { useParams } from 'react-router';
import { receipes } from '../components/receipesdata';
import { FaStar } from 'react-icons/fa';

export default function FullReceipe() {
    let params = useParams();
    let receipeId = params.id;
    let receipe = receipes.find((r) => r.id == receipeId);
    let rating = Math.round(receipe.rating);

    let ratingUI = [];

    for (var i = 1; i <= rating; i++) {
        ratingUI.push(<FaStar key={i} />);
    }

    return (
        <div className="max-w-6xl mx-auto p-6 bg-gradient-to-br from-white via-green-50 to-white min-h-screen">
            <div className="grid md:grid-cols-2 gap-8 items-start">
                
                {/* Left Column: Image & Rating */}
                <div className="space-y-5">
                    <img
                        src={receipe.image}
                        className="w-full rounded-2xl shadow-xl object-cover border-4 border-green-200"
                        alt={receipe.name}
                    />
                </div>

                {/* Right Column: Details */}
                <div className="space-y-6">
                    <h2 className="text-4xl font-extrabold text-green-700">{receipe.name}</h2>

                    {/* Rating */}
                    <div className="flex items-center gap-1 text-yellow-400 text-xl">
                        {ratingUI}
                        <span className="text-gray-600 ml-2 text-base font-medium">
                            {receipe.rating.toFixed(1)}
                        </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {receipe.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 leading-relaxed text-[17px]">
                        {receipe.description || "A healthy and delicious dish packed with fresh ingredients."}
                    </p>

                    {/* Basic Info Section */}
                    <div className="bg-white rounded-xl p-4 shadow-md grid grid-cols-2 sm:grid-cols-3 gap-3 border border-green-100">
                        <p><span className="font-semibold text-green-700">Prep Time:</span> {receipe.prepTimeMinutes} mins</p>
                        <p><span className="font-semibold text-green-700">Cook Time:</span> {receipe.cookTimeMinutes} mins</p>
                        <p><span className="font-semibold text-green-700">Servings:</span> {receipe.servings}</p>
                        <p><span className="font-semibold text-green-700">Difficulty:</span> {receipe.difficulty}</p>
                        <p><span className="font-semibold text-green-700">Cuisine:</span> {receipe.cuisine}</p>
                        <p><span className="font-semibold text-green-700">Calories/Serving:</span> {receipe.caloriesPerServing} kcal</p>
                    </div>

                    {/* Ingredients */}
                    <div>
                        <h3 className="text-xl font-semibold text-green-800 mb-2">🧂 Ingredients</h3>
                        <ul className="list-disc list-inside text-gray-800 space-y-1">
                            {receipe.ingredients.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Instructions */}
                    <div>
                        <h3 className="text-xl font-semibold text-green-800 mb-2">👩‍🍳 Instructions</h3>
                        <ol className="list-decimal list-inside text-gray-800 space-y-1">
                            {receipe.instructions.map((step, i) => (
                                <li key={i}>{step}</li>
                            ))}
                        </ol>
                    </div>

                    {/* Button */}
                    <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-lg transition duration-300">
                        Cook This Recipe 🍳
                    </button>
                </div>
            </div>
        </div>
    );
}


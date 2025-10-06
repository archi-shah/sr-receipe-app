import { useParams, Link } from 'react-router'
import { receipes } from "../components/receipesdata";

export default function Meals() 
{
    let params = useParams()
    let meal = params.meal
    let receipeByMealtype = receipes.filter((e) => e.mealType.includes(meal))

    let t = receipeByMealtype.map((r) =>
    {
        return (
            <div key={r.id} className="flex flex-col items-center bg-white rounded-3xl shadow-lg p-6 w-64 text-center hover:shadow-2xl transition-shadow duration-300">
                <img src={r.image} alt={r.name} className="w-full h-44 object-cover rounded-2xl mb-5" />
                <div className="text-2xl font-semibold text-orange-500 mb-2 tracking-wide">{r.name}</div>
                <div className="text-gray-600 mb-1"><span className="font-semibold">Difficulty Level:</span> {r.difficulty}</div>
                <div className="text-gray-600 mb-4"><span className="font-semibold">Type:</span> {r.mealType}</div>
                <Link 
                  to={'/FullReceipe/' + r.id} 
                  className="inline-block bg-gradient-to-r from-orange-400 to-amber-500 text-white px-6 py-2 rounded-full shadow-md hover:brightness-110 transition duration-300"
                >
                  Full Receipe
                </Link>
            </div>
        )
    })

    return (
        <div className="max-w-7xl mx-auto p-10 bg-gradient-to-b from-orange-50 to-white min-h-screen">
            <h1 className="text-4xl font-extrabold text-orange-500 text-center mb-12 tracking-wide">
                {meal ? `${meal} Receipes` : "All Receipes"}
            </h1>
            <div className="flex gap-8 flex-wrap justify-center">
                {t}
            </div>
        </div>
    )
}

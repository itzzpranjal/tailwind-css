import React from 'react'
import Navbar from '../components/navbar.jsx'

import imgFeatureFurniture from '../assets/1p.png'

function Home() {
  return (
    <div>
    
      <Navbar />
     
    
      <div className="m-10 mt-20">
        <div className="flex justify-center">
          <img
            src={imgFeatureFurniture}
            alt="feature_furniture"
            className="rounded-lg  max-h-[600px] w-auto"
          />
        </div>

        <h1 className="text-center text-4xl my-5 font-bold text-violet-700">
         Food Recipes
        </h1>

        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 text-gray-800">
          <h2 className="text-2xl font-semibold text-violet-700 mb-3">Classic Tomato Pasta</h2>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
              <img
                src={imgFeatureFurniture}
                alt="tomato-pasta"
                className="rounded-lg w-full h-auto object-cover"
              />
            </div>

            <div className="md:w-2/3">
              <h3 className="font-semibold mt-0">Ingredients</h3>
              <ul className="list-disc list-inside mb-4 text-gray-700">
                <li>300g pasta (spaghetti or penne)</li>
                <li>2 tbsp olive oil</li>
                <li>3 cloves garlic, minced</li>
                <li>400g canned crushed tomatoes</li>
                <li>Salt, pepper, red pepper flakes to taste</li>
                <li>Fresh basil and grated Parmesan to serve</li>
              </ul>

              <h3 className="font-semibold">Steps</h3>
              <ol className="list-decimal list-inside text-gray-700">
                <li>Cook pasta according to package instructions until al dente. Reserve 1/2 cup pasta water.</li>
                <li>In a large pan, heat olive oil over medium heat. Add garlic and cook 30–60s until fragrant.</li>
                <li>Add crushed tomatoes, simmer 8–10 minutes. Season with salt, pepper, and red pepper flakes.</li>
                <li>Toss pasta into the sauce with a splash of reserved pasta water to loosen. Cook 1–2 minutes together.
                </li>
                <li>Serve topped with fresh basil and grated Parmesan.</li>
              </ol>
            </div>
          </div>
        </div>
 
      </div>

        </div>
      
  )
}

export default Home
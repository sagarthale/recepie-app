import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/recipes/${id}`);
        setRecipe(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    getData();
  }, [id]);

  if (!recipe) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-8">
      
      <div className="flex gap-10 items-start">
        

        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-80 w-80 object-cover rounded-xl shadow-lg"
          
        />

        <div className="max-w-xl">
          <h2 className="text-2xl font-bold mb-4">
            {recipe.name}
          </h2>

          <p className="text-gray-700 leading-relaxed font-semibold mt-30 ml-10">
            {recipe.instructions}
          </p>
        </div>

      </div>
 </div>
  );
};

export default RecipeDetail;
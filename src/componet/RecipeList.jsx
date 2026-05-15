import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { toggleLike } from "../likeSlice";
import banner from "../assets/food_web_banner_31.jpg";
import { useNavigate } from "react-router-dom";

const RecipeList = () => {

  const [recipes, setRecepies] = useState([]); 
  const navigate = useNavigate();
const likes = useSelector((state) => state.likes.likes);
const dispatch = useDispatch();


useEffect(() => {
  const getData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/recipes");
      setRecepies(res.data.recipes);
      console.log(res.data);
      
    } catch (err) {
      console.log(err);
    }
  };

  getData();
}, []);
  return (
     <div>

      
      <img 
        src={banner} 
        className="w-full h-80 object-cover mt-2" 
      />
  
 <p className=" flex flex-col justify-between items-center font-light p-5 border-l-red-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis perspiciatis accusamus aliquam necessitatibus deleniti cumque, delectus, corrupti neque voluptas, veniam at perferendis harum molestias ullam earum vitae consequatur ipsum adipisci Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis perspiciatis!</p>
    <h3 className="flex justify-end font-extrabold mb-5">S.T Patil chef</h3>
    
     <div className="grid grid-cols-4 gap-7">
  {recipes.map((item) => (
    <div key={item.id} className="border p-2">
      
      <h3>{item.name}</h3>

      <img 
        src={item.image} 
        className="w-full h-40 object-cover border-2 cursor-pointer"
        onClick={() => navigate(`/recipe/${item.id}`)}
      />

   
      <button
  onClick={() => dispatch(toggleLike(item.id))}
>
  {likes[item.id] ? "❤️ Liked" : "🤍 Like"}
</button>
    </div>
  ))}
</div>
    </div>
  );
};

export default RecipeList;



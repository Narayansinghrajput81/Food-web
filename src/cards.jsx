import react from "react";
import image1 from "./assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from "react-redux";
import { AddItem } from "./redux/cart";
import { toast } from "react-toastify";


function Cards({ id, name, image, price, type} ) {
  let dispatch = useDispatch()
  return (
    <div className="w-[150px] h-[300px] md:w-[300px] md:h-[400px] p-3 hover:border-3 cursor-pointer hover:border-green-300 hover:transition-all  bg-white rounded-lg flex flex-col gap-3 shadow-lg">
      <div className="w-[100%] h-[100%] md:h-[60%]  overflow-hidden rounded-lg">
        <img src={image} className="object-cover"/>
      </div>
      <div className="font-semibold text-8">
        {name}
      </div>
      <div className="flex justify-between items-center">
        <div className="text-green-600 font-bold text-[12px] md:text-lg">
          Rs {price}/-
          </div>
        <div className="flex items-center justify-center gap-2 text-[12px] md:text-lg text-green-600 font-bold">
          {type === "veg"? <LuLeafyGreen />: <GiChickenOven />} <span>{type}</span>
          </div>
      </div>
    <button className="w-full text-white font-bold bg-green-600 p-4 rounded-lg hover:bg-green-300 transition-all" onClick={() => {dispatch(AddItem({id:id, name:name, price:price, image:image,qty:1}));
    toast.success("Item Added")}
    }>Add a Dish</button>
    </div>
  );
}

export default Cards;

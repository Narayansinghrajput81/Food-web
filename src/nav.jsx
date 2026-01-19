import { MdFoodBank } from "react-icons/md";
import { RiShoppingBag3Line } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";
import { useContext, useEffect } from "react";
import { dataContext } from "./context/context";
import food_items from "./food";
import { useSelector } from "react-redux";


function Nav() {

    let {input, setInput, cate, setCate, showCart, setShowCart}= useContext(dataContext)
    useEffect(() => {
        let newList = food_items.filter((item) => item.food_name.toUpperCase().includes(input) || item.food_name.toLowerCase().includes(input))
        setCate(newList)
    },[input])

     let items = useSelector(state=>state.cart);
     console.log(items);
     

    return(
        <div className="flex justify-between items-center px-2  h-20 gap-3">
            <div className=" w-14 h-12 bg-white shadow-md rounded-md flex justify-center items-center">
                <MdFoodBank className="w-10 h-8 text-green-600"/>
            </div>
                <form className="flex items-center gap-5 w-[70%] h-12 bg-white shadow-md rounded-md px-8" onSubmit={(e) => e.preventDefault()} >
                    <FaSearch className="text-green-600"/>
                    <input type="text" placeholder="search" className="w-[100%] outline-none text-green-500" 
                    onChange={(e) => setInput(e.target.value)} value={input}/>
                 </form>   
            <div className="w-14 h-12 bg-white shadow-md rounded-md flex justify-center items-center relative" onClick={() => {setShowCart(true)}}>
                <span className="absolute top-0 right-2 text-green-600 font-bold text-[15px]">{items.length}</span>
                <RiShoppingBag3Line className="w-10 h-8    text-green-600 m-auto"/>
            </div>
        </div>
    )
}

export default Nav;
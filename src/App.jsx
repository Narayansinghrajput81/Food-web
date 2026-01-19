// import react from 'react'

import { useContext, useState } from "react";
import Cards from "./cards";
import catagories from "./catagory";
import food_items from "./food";
import Nav from "./nav";
import { dataContext } from "./context/context";
import { RxCross1 } from "react-icons/rx";
import Card2 from "./card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";


function App() {
  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);
  function filtar(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category
      );
      console.log(newList);
      setCate(newList);
    }
  }

  let items = useSelector((state) => state.cart);

  let subTotal = items.reduce((total, item) => total +item.qty * item.price, 0);
  let deliceryFee = 20;
  let taxes = Math.ceil((subTotal * 0.05) / 100);
  let total = subTotal + deliceryFee + taxes;

  return (
    <div className="bg-gray-100 w-[100%] h-[100%]">
      <Nav />
      {!input ? (
        <div className="flex flex-wrap gap-7 items-center justify-center">
          {catagories.map((item) => {
            return (
              <div
                className="bg-white w-[50px] md:w-[140px] h-[60px] md:h-[140px] flex-col items-start gap-3 p-2 md:p-5 text-gray-700 text-[10px] md:text-[20px]  hover:bg-green-200 rounded-md shadow-md cursor-pointer transition-all duration-200"
                onClick={() => filtar(item.name)}
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}
      <div className="flex flex-wrap justify-center items-center gap-3 px-4 pt-15 pb-15">
        {cate.length>1?cate.map((item) => (
          <Cards
            id={item.id}
            name={item.food_name}
            image={item.food_image}
            type={item.food_type}
            price={item.price}
          />
        )):
        <div className="font-bold text-3xl text-green-600">
          No Dish Found
          </div>
          }
        
      </div>
      <div
        className={`w-full  md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-7 transition-all duration-500 overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex justify-between w-[100%] items-center">
          <span className="text-green-600 text-[20px] font-semibold">
            Order Items
          </span>
          <RxCross1
            className="w-[30px] h-[30px] text-green-600 text-[20px] font-semibold cursor-pointer hover:text-gray-700"
            onClick={() => setShowCart(false)}
          />
        </header>
        {items.length>0?
        < >
        <div className="w-full mt-4 flex flex-col gap-5">
          {items.map((item) => (
            <Card2
              name={item.name}
              image={item.image}
              price={item.price}
              id={item.id}
              qty={item.qty}
            />
          ))}
        </div>
        <div className="w-full border-t-2 border-b-2 border-gray-500 p-4">
          <div className="w-full flex flex-col gap-2 mt-3">
            <div className="w-full flex justify-between items-center">
              <span className="text-gray-500 font-semibold text-lg">
                Item Price
              </span>
              <span className="text-green-500 font-semibold text-lg">
                {subTotal}
              </span>
            </div>
            <div className="w-full flex justify-between items-center">
              <span className="text-gray-500 font-semibold text-lg">
                Delivery Fee
              </span>
              <span className="text-green-500 font-semibold text-lg">
                {deliceryFee}
              </span>
            </div>
            <div className="w-full flex justify-between items-center">
              <span className="text-gray-500 font-semibold text-lg">Taxes</span>
              <span className="text-green-500 font-semibold text-lg">
                {taxes}
              </span>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-between items-center p-4">
          <span className="text-gray-500 font-semibold text-lg">Total</span>
          <span className="text-green-500 font-semibold text-lg">{total}</span>
        </div>
        <button  className="w-full text-white font-bold bg-green-600 p-4 rounded-lg hover:bg-green-300 transition-all" onClick={() => {
          toast.success("Order Successfully Placed....")}}>Place Order</button>
        </>: <div className="p-8 text-center text-lg font-bold text-green-500">Empty Cart.....</div>}
        
      </div>
    </div>
  );
}

export default App;

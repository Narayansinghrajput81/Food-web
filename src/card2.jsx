
import { useDispatch } from "react-redux";
import image1 from "./assets/image1.avif"
import { RiDeleteBin6Fill } from "react-icons/ri";
import { dicrementQty, incrementQty, RemoveItem } from "./redux/cart";


function Card2 ({name, id, price, image, qty}) {
    let dispatch = useDispatch()
    return(
        <div className="w-full h-[120px] m-4 p-2 shadow-lg flex justify-between">
            <div className="w-[60%] h-full  flex gap-10">
                <div className="w-[50%] h-full overflow-hidden">
                    <img src={image} className="rounded-lg object-cover" />
                </div>
                <div className="flex flex-col gap-10 md:gap-3 font-bold">
                    <div>{name}</div>
                    <div className=" flex justify-around w-[100px] h-[40px] rounded-lg overflow-hidden shadow-lg text-green-500 border-3 border-green-500 text-xl">
                        <button className="bg-white w-[30%] flex justify-center items-center hover:bg-gray-300" onClick={()=> {qty>1?dispatch(dicrementQty({id:id})):1}}>-</button>
                        <span className="bg-slate-100 w-[40%] flex justify-center items-center">{qty}</span>
                        <button className="bg-white w-[30%] flex justify-center items-center hover:bg-gray-300" onClick={() => {dispatch(incrementQty({id:id}))}}>+</button>
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-start items-end gap-8">
                <span className="text-green-500 font-semibold text-xl">Rs {price}/-</span>
                <RiDeleteBin6Fill className="w-[30px] h-[30px] text-red-500 cursor-pointer" onClick={()=> dispatch(RemoveItem(id))}/>
            </div>
        </div>
    )
}

export default Card2
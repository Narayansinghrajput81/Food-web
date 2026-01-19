import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { RiBowlLine } from "react-icons/ri";
import { CiBowlNoodles } from "react-icons/ci";
import { MdFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";

const catagories = [
    {
        id: 1,
        name:"All",
        icon:<TiThSmallOutline className="text-green-500 w-8 h-8 md:w-16 md:h-16"/>
    },
    {
        id: 2,
        name:"breakfast",
        icon:<MdOutlineFreeBreakfast className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    },
    {
        id: 3,
        name:"soups",
        icon:<RiBowlLine className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    },
    {
        id: 4,
        name:"pasta",
        icon:<CiBowlNoodles className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    },
    {
        id: 5,
        name:"main",
        icon:<MdFoodBank className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    },
    {
        id: 6,
        name:"pizza",
        icon:<GiFullPizza className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    },
    {
        id: 7,
        name:"burger",
        icon:<GiHamburger className="text-green-500 w-8 h-8 md:w-16 md:h-16" />
    }
]

export default catagories;
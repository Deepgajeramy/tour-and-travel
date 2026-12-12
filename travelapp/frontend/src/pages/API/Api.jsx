import { BiCalendar, BiSearch } from 'react-icons/bi'
import { IoLocation } from 'react-icons/io5'
import images from '../../utils/images'
import { FaPhoneAlt } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { GiWorld } from 'react-icons/gi';
import { GrMapLocation } from "react-icons/gr";
import { MdTravelExplore } from "react-icons/md";
import { LuCompass } from "react-icons/lu";
import { LuTicket } from "react-icons/lu";

export const box = [
    {
        title: "Activities",
        icon:<LuTicket/>,
        desc: "Experience thrilling river rafting, hiking, and local adventures designed for every traveler.",
        image: images.activities  
    },
    {
        title: "Travel Arrangements",
        icon:<MdTravelExplore/>,
        desc: "We handle your transport, stay, and itinerary so you can explore without worry.",
        image: images.arrangement

    },
    {
        title: "Private Guide",
        icon:<LuCompass/>,
        desc: "Enjoy expert local guidance with a personal guide who knows every hidden gem.",
        image: images.guide
    },
    {
        title: "Location Manager",
        icon:<GrMapLocation/>,
        desc: "Our location experts ensure perfect spots, logistics, and seamless destination planning.",
        image: images.manager
    },

]

export const destination = [
    {
        title: "Philippines",
        time: "8 Tours",
        image: images.Philippines
    },
    {
        title: "Canada",
        time: "2 Tours",
        image: images.canada
    },
    {
        title: "Thailand",
        time: "5 Tours",
        image: images.activities
    },
    {
        title: "Australia",
        time: "5 Tours",
        image: images.australia
    },
]

export const blog = [
    {
        image: images.canada,
        title: "Most Popular Place In This World",
        year: "2020",
        month: "september",
        day: "11"
    },
    {
        image: images.shimla,
        title: "Most Popular Place In This World",
        year: "2020",
        month: "september",
        day: "11"
    },
    {
        image: images.manali,
        title: "Most Popular Place In This World",
        year: "2020",
        month: "september",
        day: "11"
    },

]

export const block = [
    {
        title: "HOTEL",
        type: "search",
        icon: <BiSearch />,
        place: "search",
        field: "search"
    },
    {
        title: "CHECK-IN-DATE",
        type: "date",
        icon: <BiCalendar />,
        field: "checkInData"
    },
    {
        title: "CHECK-OUT-DATE",
        type: "date",
        icon: <BiCalendar />,
        field: "checkOutData"
    },
]

export const contact =[
    {
        logo:<IoLocation />,
        title:"Address",
        des:"Vidhyapidh street, Sola, Ahmedabad, INDIA"
    },
    {
        logo:<FaPhoneAlt/>,
        title:"Contact",
        des:"+91 8347554792"
    },
    {
        logo:<MdEmail/>,
        title:"Email",
        des:"deepgajera448@gmail.com"
    },
    {
        logo:<GiWorld/>,
        title:"Website",
        des:"abc@gmail.com"
    },
]



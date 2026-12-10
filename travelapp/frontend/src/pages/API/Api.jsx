import { BiCalendar, BiSearch } from 'react-icons/bi'
import { IoLocation } from 'react-icons/io5'

import images from '../../utils/images'
import { FaPhoneAlt } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { GiWorld } from 'react-icons/gi'
import { GrLocation } from "react-icons/gr";
import { PiTreePalmDuotone } from "react-icons/pi";
import { GrMapLocation } from "react-icons/gr";
import { MdTravelExplore } from "react-icons/md";
import { LuCompass } from "react-icons/lu";
import { LuActivity, LuTicket } from "react-icons/lu";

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
export const place = [
    {
        image: images.manali,
        person: "₹ 500/person",
        day: "7 Days Tour",
        title: "manali",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "Himachal pradesh",
        near: "near mountain"
    },
    {
        image: images.shimla,
        person: "₹ 500/person",
        day: "8 Days Tour",
        title: "shimla",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "Himachal pradesh",
        near: "near mountain"
    },
    {
        image: images.taj,
        person: "₹ 500/person",
        day: "10 Days Tour",
        title: "taj mahal",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "delhi",
        near: "near location"
    },
    {
        image: images.gate,
        person: "₹ 500/person",
        day: "12 Days Tour",
        title: "India gate",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "delhi",
        near: "near place"
    },
    {
        image: images.jaipur,
        person: "₹ 500/person",
        day: "15 Days Tour",
        title: "jaipur",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "rajasthan",
        near: "near rajasthan"
    },
    {
        image: images.goa,
        person: "₹ 500/person",
        day: "20 Days Tour",
        title: "goa",
        icon1:<PiTreePalmDuotone/>,
        icon:<GrLocation/>,
        loca: "goa",
        near: "near goa beach"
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

export const hotel = [
    {
        title: "taj hotel",
        loca: "mumbai",
        near: "near beach",
        day: "7 days tour",
        image: images.tajhotel
    },
    {
        title: "vivanta",
        loca: "ahmedabad",
        near: "near SG highway",
        day: "9 days tour",
        image: images.vivanta
    },
    {
        title: "The-lalit-hotel",
        loca: "mumbai",
        near: "near city",
        day: "10 days tour",
        image:  images.lalit
    },
    {
        title: "tridiant-hotel",
        loca: "mumbai",
        near: "near city",
        day: "12 days tour",
        image: images.tridiant
    },
    {
        title: "radison",
        loca: "mumbai",
        near: "near city",
        day: "15 days tour",
        image: images.radison
    },
    {
        title: "sahara",
        loca: "mumbai",
        near: "near city",
        day: "20 days tour",
        image: images.sahara
    },
    {
        title: "marriott",
        loca: "mumbai",
        near: "near city",
        day: "15 days tour",
        image: images.marriott
    }, {
        title: "auris",
        loca: "mumbai",
        near: "near city",
        day: "17 days tour",
        image: images.auris
    }, {
        title: "sahara",
        loca: "mumbai",
        near: "near mountain",
        day: "19 days tour",
        image: images.sahara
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
        des:"+91 1234567890"
    },
    {
        logo:<MdEmail/>,
        title:"Email",
        des:"abc@gmail.com"
    },
    {
        logo:<GiWorld/>,
        title:"Website",
        des:"abc@gmail.com"
    },
]



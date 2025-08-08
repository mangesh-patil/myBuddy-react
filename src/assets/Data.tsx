import { Avatar } from "@mantine/core";
import { IconBarbellFilled, IconBraces, IconCake, IconCameraStar, IconDeviceGamepad2, IconMapPin, IconMotorbike, IconPlane, IconPlayFootball, IconUsersGroup } from "@tabler/icons-react";

     export const userList=[
        {"name":"India","path":"/countries/in.png"},
        {"name":"Us","path":"/countries/us.png"},
        {"name":"China","path":"/countries/china.png"},
        {"name":"Germany","path":"/countries/genrmany.png"},
        {"name":"Isreal","path":"/countries/isreal.png"},
        {"name":"France","path":"/countries/france.png"},
];

export const interestCat=[
    {"icon":<IconCameraStar height={50} width={50} stroke={1}/>,"header":"Photography","info":"Find your photography partner","total":"400+ People interested"},
    {"icon":<IconDeviceGamepad2 height={50} width={50} stroke={1}/>,"header":"Gaming","info":"Need an extra player?","total":"1000+ People intersted"},
    {"icon":<IconBraces height={50} width={50} stroke={1}/>,"header":"Coding","info":"Work together","total":"100+ people interested"},
    {"icon":<IconMotorbike height={50} width={50} stroke={1}/>,"header":"Riding","info":"Explore new places with your riding buddy","total":"100+ people interested"},
    {"icon":<IconPlayFootball height={50} width={50} stroke={1}/>,"header":"Soccer","info":"Make your team for next tournament","total":"300+ people interested"},
    {"icon":<IconBarbellFilled height={50} width={50} stroke={1}/>,"header":"Gym","info":"Your last workout set makes difference","total":"100+ people interested"},
    {"icon":<IconPlane height={50} width={50} stroke={1}/>,"header":"Tour","info":"Plan your next trip","total":"150+ people interested"},
    
]

export const testinomial=[
    {"image":"/testinomial/sona.png", "name":"Sonali Patil", "Rating":4,"cmnt":"Found a dance group here. Thanks!"},
    {"image":"/testinomial/mangesh.jpg","name":"Mangesh Patil", "Rating":5,"cmnt":"Been using since 2 years, totally worth it."},
    {"image":"/testinomial/netra.png","name":"Netrakshi Shinde", "Rating":4,"cmnt":"Found a healthy cooking recipes sharing group here."},
    {"image":"/testinomial/ani.png","name":"Aniruddha Shinde", "Rating":4,"cmnt":"Met my supplier here, Happy!"},
    {"image":"/testinomial/ivaan.png","name":"Ivaan Shinde", "Rating":5,"cmnt":"This is fake review! I'm just a kid!"},
]

export const links=[
    {"name":"Company","link":['About us','Contact us','Privacy policy','Terms & conditions']},
    {"name":"Support","link":['Help & support','Feedback','FAQs']}, 
]

export const dropdownValues=[
    {"item":"Interest","options":['Football','Cricket','Music','Adventure','Bikes','Cooking']},
    {"item":"Location","options":['Ulwe','Belapur','Juinagar','Nerul','Sanpada','Vashi']}
]

export const dropdownData1=[
    {"title":"Interest","icon":<IconUsersGroup stroke={1}/>,"options":['Cricket','Football','Cycling']},
    {"title":"Location","icon":<IconMapPin stroke={1}/>,"options":['Ulwe','Belapur','Vashi']},
    {"title":"Age Group","icon":<IconCake stroke={1}/>,"options":['10-12','13-18','18-30','31-60']},
]


export const searchResults=[
    {"name":"Mangesh Patil","icon":<Avatar src={'/mangesh.jpg'}/>,"age":'32',"location":"Ulwe","rating":"4","info":"Interested in cricket on weekends and football.","interests":["Cricket","Football","Carrom"]},
    {"name":"Sonali Patil","icon":<Avatar src={'/testinomial/sona.png'}/>,"age":'37',"location":"Ulwe","rating":"5","info":"Up for dance practice","interests":["Sleep","Dance","Sleep"]},
    {"name":"Aniriddha Shinde","icon":<Avatar src={'/testinomial/ani.png'}/>,"age":'36',"location":"Sanpada","rating":"4","info":"I love to travel","interests":["Travel","Bagpacking"]},
    {"name":"Netra Shinde","icon":<Avatar src={'/testinomial/netra.png'}/>,"age":'37',"location":"Sanpada","rating":"5","info":"Cooking is my passion","interests":["Cooking","Yoga","Plants"]},
    {"name":"Ivaan Shinde","icon":<Avatar src={'/testinomial/ivaan.png'}/>,"age":'5',"location":"Sanpada","rating":"4","info":"I love making chaos and breaking things at home","interests":["Boxing","Running","Crying"]},
    {"name":"Netaji Patil","icon":<Avatar src={'/testinomial/netaji.JPG'}/>,"age":'60',"location":"Ulwe","rating":"4","info":"Love walks","interests":["Walking","Irritate People","Cursing"]},
    ]
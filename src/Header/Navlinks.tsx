import { Link, useLocation } from "react-router-dom";

const Navlinks = () => {
const links=[
    {name:"Find Buddy",url:"/find-buddy"},
    {name:"My Interest",url:"/my-interest"},
    {name:"About us",url:"/about-us"},
    {name:"Sign up",url:"/signup"}
     
]
const  location=useLocation();
  return <div className="flex gap-6 h-full items-center">
        {
        links.map((link,index)=><div className={`${link.url==location.pathname?"border-bright-sun-400 text-bright-sun-400":"border-mine-shaft-900 text-mine-shaft-300"} border-t-[2px] h-12 flex items-center`} >
           <Link key={index} to={link.url}>{link.name}</Link>
           </div>
        )}
         
        </div>
  

    }
export default Navlinks;

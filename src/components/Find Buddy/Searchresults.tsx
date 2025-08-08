import {  Button, Divider, Rating } from "@mantine/core"
import { IconHeart } from "@tabler/icons-react"
import { Link } from "react-router-dom"

 
const Searchresults = (props:any) => {
  return (
    <div className="flex h-56 w-80 overflow-hidden  rounded-lg     hover:shadow-bright-sun-400
                            hover:shadow-[0_0_5px_2px_black] transition duration-300 ease-out ">
      <div className=" rounded-lg pt-3 px-4  bg-mine-shaft-800 w-full">
            <div className="flex  gap-4 items-center ">
                <div> {props.icon}</div>
                <div className="flex items-center justify-between w-full">
                    <div>
                        <div >{props.name}</div>
                        <div  className="text-sm">Age: {props.age} &bull; {props.location}</div>
                    </div>
                    <div>
                        <IconHeart/> 
                    </div>
                </div> 
            </div>
           
            <div className="pt-4">
                <Rating defaultValue={props.rating} readOnly/>
            </div>
           <div className="text-xs mt-2"> {props.info}
           </div>
            <div className="pt-4 flex gap-2 text-xs" >
                {props.interests.map((item:any,i:any)=><div key={i}>
                         <div className="bg-mine-shaft-600  px-2 py-1 text-center rounded-lg text-bright-sun-400">{item}</div> 
                </div>
                )}
               
            </div>
                <Divider size="sm"  mt={10} />
                <div className="flex pt-2 [&>*]:w-1/2 [&>*]:px-2  ">
                    <div><Link to={'/profile'}> <Button color="brightsun.4" fullWidth  size="xs" variant="outline">Profile</Button></Link></div>
                    <div><Button color="brightsun.4" fullWidth  size="xs" variant="light">Message</Button></div>
                </div>
      </div>
    </div>
  )
}

export default Searchresults

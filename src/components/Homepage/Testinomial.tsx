import { Avatar, Rating } from "@mantine/core"
import { testinomial } from "../../assets/Data"

const Testinomial = () => {
  return (
    <div className=" flex items-center flex-col gap-4 mt-16 pb-10">
      <div className="text-3xl text-mine-shaft-200">What users say <span className="text-3xl text-bright-sun-400">about us?</span></div>
        <div className="flex gap-20 mx-10 mt-10 justify-evenly">
            {
                testinomial.map((t,index)=><div key={index} className="border border-bright-sun-400 rounded-xl p-2 mb-6 h-30 w-5/6 " >
                    <div className=" flex gap-6 items-center ">
                     <div > 
                        <Avatar src={t.image} radius="xl" size={60}/>
                     </div>
                     <div>
                        <div className="text-mine-shaft-100  ">{t.name}</div>
                        <Rating value={t.Rating} readOnly />
                    </div>
                    </div>
                        <div className="text-sm text-mine-shaft-300  mt-4"> {t.cmnt}</div>
                    </div>
                    
                
            )}
            </div>
    </div>
  )
}

export default Testinomial

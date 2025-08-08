import { Carousel } from "@mantine/carousel"
import { interestCat } from "../../assets/Data"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"

const InterestCategory = () => {
  return (
    <div className=" mt-16">
      <div className="text-mine-shaft-200 text-4xl text-center">Browse by <span className="text-bright-sun-400">interest</span></div>
        <div className=" mt-10">
        <Carousel slideSize="22%"   slideGap="md"  className="[&_button]:bg-bright-sun-400 [&_button]:border-none
           [&_button]:hover:opacity-60 [&_button]:opacity-0 hover:[&_button]:opacity-100 "
        loop nextControlIcon={<IconArrowRight className="h-8 w-8" />}
                                                    previousControlIcon={<IconArrowLeft className="h-8 w-8" /> }>
            {
                interestCat.map((interest,index)=><Carousel.Slide>
                     <div key={index} className="flex flex-col gap-1 justify-between items-center text-center
                                                  border border-bright-sun-400 rounded-xl p-2 px-4 mx-14 pt-6 my-5 mb-10 pb-4   
                                                   h-60 w-5/6 hover:shadow-[0_0_5px_2px_black] transition duration-300 ease-out hover:shadow-bright-sun-300 cursor-pointer">
                    
                            <div className="bg-bright-sun-400 rounded-full p-2" > {interest.icon} </div>
                            <div className="text-xl font-bold text-mine-shaft-200">{interest.header}</div>
                            <div className="text-m text-mine-shaft-200">{interest.info}</div>
                            <div className="text-xl text-bright-sun-400">{interest.total}</div>

                     
                </div>
                </Carousel.Slide>)
            }
            </Carousel>
        </div>
    </div>
  )
}

export default InterestCategory

import { Avatar, TextInput } from "@mantine/core"
import { IconSearch } from "@tabler/icons-react"

const Landingpage = () => {
  return (
    <div className="flex justify-between items-center px-6 content-center   pt-24">

      <div className="flex flex-col gap-2 w-[45%]">
        <div className=" text-6xl font-bold [&>span]:text-bright-sun-400 leading-tight text-mine-shaft-200">Meet people in <span>real time</span></div>
        <div className="text-2xl text-mine-shaft-300 mt-6">Here you can meet people with same interest as yours and connect with them easily.</div>
        <div className="flex gap-2 text-mine-shaft-200 mt-8">
            <TextInput className=" bg-mine-shaft-600 rounded-lg px-2 [&_input]:text-mine-shaft-200" variant="unstyled" label="By location" placeholder="India" />
            <TextInput className=" bg-mine-shaft-600 rounded-lg px-2  [&_input]:text-mine-shaft-200"  variant="unstyled" label="By interest" placeholder="Cricket" />
            <div className="flex items-center justify-center h-full w-24 bg-bright-sun-400 text-mine-shaft-100 rounded-lg p-2 hover:bg-bright-sun-600 cursor-pointer">
                <IconSearch className=" px-2 h-[85%] w-[85%]  "/>
            </div>
        </div>
      </div>
      <div className=" flex flex-col w-[55%] relative">
            <div className="">
                <img src="/social.png"></img>
            </div>
        <div className="flex flex-col absolute left-[10%] top-[80%] w-fit rounded-lg p-2 backdrop-blur-md border-2  border-bright-sun-400 ">
            <div className="w-fit text-mine-shaft-100">
                1k+ People met
            </div>
            <div className="text-center mb-1 text-mine-shaft-100">
                <Avatar.Group>
                    <Avatar src="avatar-7.png" />
                    <Avatar src="avatar-8.png" />
                    <Avatar src="avatar-9.png" />
                    <Avatar>+1K</Avatar>
                </Avatar.Group>
            </div>
        </div>
      </div>

    </div>

  )
}

export default Landingpage

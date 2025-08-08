import { IconBrandFacebook, IconBrandInstagram, IconBrandX, IconHeartHandshake } from '@tabler/icons-react'
import { links } from '../assets/Data'
import { useLocation } from 'react-router-dom';
 
const Footer = () => {
    const location=useLocation();

    return (
      location.pathname!='/signup' && location.pathname!='/login' ?
    <div className='bg-mine-shaft-700 pt-10 flex gap-8 justify-around px-10  '>
        <div>
        <div className="flex items-center text-xl gap-3 text-bright-sun-400">
            <IconHeartHandshake className="h-7 w-7" stroke={1}/>
            <div className="mt-2">MyBuddy</div>
        </div>
        <div className='text-mine-shaft-300 mt-2 w-10/12'>The portal for making new friends, find new groups and people with same interest as yours!</div>
        <div className='mt-4 flex gap-6 mb-4 '>
            <div className='text-bright-sun-400 bg-mine-shaft-500  rounded-full p-1 hover:bg-mine-shaft-400 cursor-pointer'><IconBrandInstagram stroke={1} size={30}/></div>
            <div className='text-bright-sun-400 bg-mine-shaft-500 rounded-full p-1 hover:bg-mine-shaft-400 cursor-pointer'><IconBrandFacebook stroke={1} size={30}/></div>
            <div className='text-bright-sun-400 bg-mine-shaft-500 rounded-full p-1 hover:bg-mine-shaft-400 cursor-pointer'><IconBrandX stroke={1} size={30}/></div>
        </div>
        </div>
        <div className='flex justify-center gap-10'>
            {
                links.map((link,index)=><div key={index}>
                    <div className='text-mine-shaft-50 text-l font-semibold'>{link.name}</div>
                    <div>{link.link.map((l,index)=><div key={index} className='flex flex-col text-mine-shaft-300'>
                            <div className='cursor-pointer hover:text-bright-sun-400 hover:translate-x-2 transition duration-300 ease-in-out'><a href='${l}'>{l}</a></div>

                    </div>
                    )}</div>

                </div>)
            }
        </div>
    </div>:<></>
  )
}

export default Footer

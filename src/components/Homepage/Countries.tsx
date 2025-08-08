import Marquee from 'react-fast-marquee'
 import {userList} from '../../assets/Data'

const Countries = () => {
  return (
    <div className='flex justify-center mt-40 flex-col text-center ' >
      <div className='text-mine-shaft-200 text-4xl'>Trusted by <span className='text-bright-sun-400'>50+ countries.</span></div>

      <Marquee pauseOnHover={true}>
      {
      userList.map((user,index)=>
        <div key={index} className='flex content-center items-center gap-4 px-8  rounded-lg mx-12 mt-10 hover:bg-mine-shaft-400 cursor-pointer  '>
            <div className='h-10 w-10 mt-1 mx-1 py-1 '>
                <img src={user.path} alt={user.name}/>
            </div>
            <div className='text-mine-shaft-200'>
                {user.name}
            </div>

        </div>
      )
      }
      </Marquee>
    </div>
  )
}

export default Countries

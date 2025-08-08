import { Button, CheckIcon, PasswordInput, TextInput } from '@mantine/core'
import {  IconAt, IconX } from '@tabler/icons-react'
import   { useState } from 'react'
import { login } from '../../../pages/services'
import { Link, useNavigate } from 'react-router-dom'
import { useDisclosure } from '@mantine/hooks'
import   { validationLogin } from './validations'
import { notifications } from '@mantine/notifications'

const loginI={
    email:"", 
   password:"" 
 };
const Login = () => {
  const nav=useNavigate();

        const [loginData,setLoginData] =useState<{[key:string]:string}>(loginI);
        const [visible, { toggle }] = useDisclosure(false);
        const [formError,setFormError]=useState<{[key:string]:string}>(loginI);
        
        const handleLoginChange=(event:any)=>{
           setFormError({...formError,[event.target.name]:validationLogin(event.target.name,event.target.value)})
          setLoginData({...loginData,[event.target.name]:event.target.value})
         }
        const handleLogin=()=>{
          let valid=true;
          let newFormError:{[key:string]:string}={};
           for(let key in loginData){
                newFormError[key]=validationLogin(key,loginData[key])
               if(newFormError[key]!=="") valid=false;
           }
          setFormError(newFormError);
          if(valid===true){
                 login(loginData).
                 then((res)=>{console.log(res)
                      notifications.show({
                        title:'Login success',
                        message:"Redirecting to home page",
                        color:"green",
                        icon:<CheckIcon/>

               })
              setTimeout(()=>{nav("/homepage")},3000)
              }
                ).
                 catch((exec)=>{ 
                  notifications.show({
                    title:'Login Failed',
                    message:exec.response.data.message,
                    color:"red",
                    icon:<IconX/>

                 })
                 })
          }
        }
  return (
    <div className='w-1/2 px-20 flex flex-col justify-center gap-3'>
        <TextInput leftSection={<IconAt size={16} />} onChange={handleLoginChange} 
          error={formError.email}
           name='email' value={loginData.email} label="Email" placeholder="Your email"/>
        <PasswordInput onChange={handleLoginChange}  name='password' value={loginData.password}  label="Password"
          error={formError.password}
           visible={visible} onVisibilityChange={toggle} />
        <Button mt={4} color="brightsun.4" onClick={handleLogin} fullWidth  size="xs" variant="filled" autoContrast>Sign in</Button>
     <div className='text-xs text-center'>Don't have an account? <Link to={'/signup'} className='text-bright-sun-400'>Sign up</Link></div>
  </div> 
  )
}

export default Login

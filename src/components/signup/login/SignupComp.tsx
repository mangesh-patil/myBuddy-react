import { Button,  CheckIcon, PasswordInput, TextInput } from "@mantine/core";
import { IconAt,  IconX } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../../pages/services";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
 import { notifications } from "@mantine/notifications";
import { validations } from "./validations";
 const user = {
  firstName: "",
  email: "",
  lastName: "",
  geoTag: "",
  password: "",
  confirmPassword: ""
};
const SignupComp = () => {
  const navigate=useNavigate();

  const [data, setData] = useState<{[key:string]:string}>(user);
  const [formError, setFormError] = useState<{[key:string]:string}>(user);

  const [visible, { toggle }] = useDisclosure(false);
  const handleChange = (event: any) => {
  
    const name = event.target.name;
    const value = event.target.value;
    setFormError({...formError,[name]: validations(name,value)})
    if(name==="password" && data.confirmPassword!=="" ){
      let err="";
      setFormError({ ...formError, [name]: validations(name, value) });
      if(value!==data.confirmPassword) {
        err="Passwords do not match";
      }
         setFormError({...formError,[name]:validations(name, value),confirmPassword:err});
    }
    if(name==="confirmPassword" ){
      if(value!==data.password)  setFormError({...formError,[name]:"Passwords do not match"})
      else setFormError({...formError,[name]:""})
    }
    setData({ ...data, [name]: value });
   };

  const handleSubmit = () => {
    let valid=true;
    let newFormError:{[key:string]:string}={};
    for(let key in data){
       if(key!=="confirmPassword") newFormError[key]=validations(key,data[key]);
        else if(data[key]!==data["password"]) newFormError[key]="Password do not match."; 
         if(newFormError[key]!==undefined || newFormError[key]!=="") valid=false;   
      }
    setFormError(newFormError);
    if(valid===true){
      console.log(data)

     register(data)
      .then(() => {
        notifications.show({
          title: 'Success',
          message: 'Redirecting to Login page!',
          icon:<CheckIcon/>,
          color:"green",
          
        })
        setTimeout(()=>{navigate("/login")},3000)
        setData(user)
    })
      .catch((exec) => {
        console.log(exec)
        notifications.show({
          title: 'Failed',
          message:exec.response.data.message,
          color:"red",
          icon:<IconX/>
        })
      })
    }
  };
  return (
    <div className="flex flex-col justify-center ml-10 w-1/2 gap-2 px-20">
      <div className="text-2xl">Create Account</div>
      <TextInput
        name="firstName"
          error={formError.firstName}
        value={data.firstName}
        onChange={handleChange}
        label="First Name"
        placeholder="Your first name"
        withAsterisk
      />
      <TextInput
        name="lastName"
        error={formError.lastName}
        value={data.lastName}
        onChange={handleChange}
        label="Last Name"
        placeholder="Your last name"
        withAsterisk
      />
      <TextInput
        name="geoTag"
          error={formError.geoTag}
        value={data.geoTag}
        onChange={handleChange}
        label="Location"
        placeholder="Your location"
        withAsterisk
      />
      <TextInput
        leftSection={<IconAt size={16} />}
        onChange={handleChange}
        error={formError.email}
        name="email"
        value={data.email}
        label="Email"
        placeholder="Your email"
        withAsterisk
      />
      <PasswordInput
        label="Password"
        name="password"
        error={formError.password}
        onChange={handleChange}
        value={data.password}
        visible={visible}
        onVisibilityChange={toggle}
        withAsterisk
      />
      <PasswordInput
        label="Confirm password"
        error={formError.confirmPassword}
        name="confirmPassword"
        onChange={handleChange}
        value={data.confirmPassword}
        visible={visible}
        onVisibilityChange={toggle}
        withAsterisk
      />
      <Button
        mt={4}
        color="brightsun.4"
        onClick={handleSubmit}
        fullWidth
        size="xs"
        variant="filled"
        autoContrast
      >
        Sign up
      </Button>
      <div className="text-xs text-center">
        Already have an account?{" "}
        <Link to={"/login"} className="text-bright-sun-400">
          Login
        </Link>
      </div>
    </div>
  );
};

export default SignupComp;

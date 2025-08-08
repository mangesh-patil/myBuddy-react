const validations = (name: string, value: string) => {
   switch (name) {
   
    case "firstName":
      if (value === "") return "First name can not be empty.";
      return "";
    case "lastName":
      if (value === "") return "Last name can not be empty.";
      return "";
    case "email":
      if (value === "") return "Email can not be empty.";
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value))
        return "Email not valid.";
      return "";
    case "password":
      if (value === "") return "Password can not be empty.";
      if (
        !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/.test(
          value
        )
      )
        return "Password must be of atleast 8 charaters and must contain atleast one uppercase, one lowercase, one number and one special character.";
      return "";
    case "geoTag":
      if(value==="") return "Location is mandatory."
      return "";
    default:
      return "";
  }
};


const validationLogin = (name: string, value: string) => {
  switch (name) { 
     case "email":
     if (value === "") return "Email can not be empty.";
     if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value))
       return "Email not valid.";
     return "";
   case "password":
     if (value == "") return "Password can not be empty.";
     return "";
    
   default:
     return "";
 }
};

export  {validations,validationLogin};

import { IconHeartHandshake } from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import Login from "../components/signup/login/Login";
import SignupComp from "../components/signup/login/SignupComp";

const Signup = () => {
  const location = useLocation();

  return (
    <div className=" min-h-[90vh]  flex  overflow-hidden">
      <div
        className={`flex h-[100vh] w-[100vw] [&>*]:flex-shrink-0 transition-all ease-in-out duration-1000 ${
          location.pathname == "/signup" ? "-translate-x-1/2" : "translate-x-0"
        }`}
      >
        <Login />
        <div
          className={`w-1/2 flex items-center justify-center px-10 transition-all ease-in-out duration-1000 ${
            location.pathname == "/signup"
              ? "rounded-r-[200px]"
              : "rounded-l-[200px]"
          }  bg-mine-shaft-900`}
        >
          <div className="flex items-center text-6xl gap-3 text-bright-sun-400">
            <IconHeartHandshake size={100} stroke={1} />
            <div className="">MyBuddy</div>
          </div>
        </div>
        <SignupComp />
      </div>
    </div>
  );
};

export default Signup;

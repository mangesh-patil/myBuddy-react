import { Indicator } from "@mantine/core";
import {
  IconAdjustmentsHorizontal,
  IconBell,
  IconHeartHandshake,
} from "@tabler/icons-react";
import Navlinks from "./Navlinks";
import { useLocation } from "react-router-dom";
import MenuProfile from "./MenuProfile";

const Header = () => {
  const location = useLocation();

  return location.pathname != "/signup" && location.pathname != "/login" ? (
    <div className="bg-mine-shaft-900 flex justify-between px-6 h-26 items-center text-white w-full">
      <div className="flex items-center text-3xl gap-3 text-bright-sun-400">
        <IconHeartHandshake className="h-14 w-14" stroke={1} />
        <div className="">MyBuddy</div>
      </div>
      <Navlinks />
      <div className="flex gap-5 items-center">
        <MenuProfile />
        <div className="bg-mine-shaft-700 p-1 rounded-full">
          <IconAdjustmentsHorizontal className="h-8 w-8" stroke={1.5} />
        </div>
        <div className="bg-mine-shaft-700 p-1 rounded-full">
          <Indicator processing color="brightsun.4" size={8} offset={5}>
            <IconBell className="h-8 w-8" stroke={1.5} />
          </Indicator>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Header;

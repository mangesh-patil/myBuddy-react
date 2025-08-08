import {ComboboxComp} from "./ComboboxComp"
import { dropdownData1 } from "../../assets/Data"
import { Divider } from "@mantine/core"
 
const SearchBar = () => {
  return (
    <div className="bg-mine-shaft-900 flex pt-4 px-4">
      {
         dropdownData1.map((item,index) => <> <div key={index} className="w-1/6 p-2">
          <ComboboxComp {...item}/>
         </div>
         <Divider size="sm" orientation="vertical" />
         </>  )
  }
    </div>
  )
}

export default SearchBar

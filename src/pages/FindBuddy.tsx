  import { Divider } from "@mantine/core"
import SearchBar from "../components/Find Buddy/SearchBar"
import Searchresults from "../components/Find Buddy/Searchresults"
import { searchResults } from "../assets/Data"
  
const FindBuddy = () => {
  return (
    <div className="h-[100vh] bg-mine-shaft-900 pt-6 ">
       <Divider size="sm" mx="md" />
       <SearchBar/>
       <div className="flex flex-wrap gap-8 mt-10 mx-6 ">
              {
                searchResults.map((item,index)=><div key={index} >
                    <Searchresults {...item}/>
                </div>)
              }
       </div>
    </div>
  )
}

export default FindBuddy

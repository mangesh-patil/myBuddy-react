import Countries from "../components/Homepage/Countries";
import InterestCategory from "../components/Homepage/InterestCategory";
import Landingpage from "../components/Homepage/Landingpage";
import Testinomial from "../components/Homepage/Testinomial";
  

const Homepage=()=>{
return(
    <div className="min-h-[100vh] bg-mine-shaft-900 font-['poppins']">
     
     <Landingpage/>
     <Countries/>
     <InterestCategory/>
     <Testinomial/>
    
    </div>
);
}
export default Homepage;
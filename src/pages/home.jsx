
import Banner from "../components/sections/banner";
import FAQ from "../components/sections/faq";
import MoreReasons from "../components/sections/more.reasons";
import Trending from "../components/sections/trending";


function Home() {
  return (
    <div >
      <Banner />
      <Trending />
      <MoreReasons/>
      <FAQ/>
    </div>
  );
}

export default Home;

import React from "react";
import Homepageview from "../components/HomePagView";
import NewLaunchCarousel from "../components/NewLaunchCarousel";
import TrendingGames from "../components/TrendingGames";
import InfiniteGameRow from "../components/InfiniteGameRow";
import CasinoLobby from "../components/CasinoLobby";
import FooterSupport from "../components/FooterSupport";

function Home() {
  return <>
  

    <Homepageview />
    <NewLaunchCarousel />
    <TrendingGames />
    <InfiniteGameRow />
    <CasinoLobby />
    <FooterSupport />
  
  </>
}
export default Home;
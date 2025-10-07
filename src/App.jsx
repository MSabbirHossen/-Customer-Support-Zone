import "./App.css";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Navbar from "./components/Navbar";
// import { Suspense } from "react";

const ticketData = async () => {
  const res = await fetch("/tickets.json");
  return res.json();
};

const ticketPromise = ticketData();

function App() {
  return (
    <div className="bg-[#f5f5f5]">
      <Navbar></Navbar>
      <Banner></Banner>
      <Main ticketPromise={ticketPromise}></Main>
      <Footer></Footer>
    </div>
  );
}

export default App;

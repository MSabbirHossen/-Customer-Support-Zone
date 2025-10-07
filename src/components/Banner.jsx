import React from "react";
// import vector1 from "../assets/vector1.png";
// import vector2 from "../assets/vector2.png";

const Banner = () => {
  return (
    <div className="w-11/12 mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-10  text-white text-xl font-bold my-5">
      <div
        className="w-full md:w-1/2 h-[15vh] md:h-[30vh] rounded-lg flex items-center justify-center bg-gradient-to-r from-[#6530E4] via-[#7840E8] to-[#8B50ED]"
        //   style={{
        //     backgroundImage: `url(${vector1})`,
        //     backgroundSize: "cover",
        //     backgroundRepeat: "no-repeat",
        //   }}
      >
        <h5 className="text-center ">
          In-progress <br />
          <span className="md:text-6xl"> 0 </span>
        </h5>
      </div>
      <div
        className="w-full md:w-1/2 h-[15vh] md:h-[30vh] rounded-lg flex items-center justify-center bg-gradient-to-r from-[#54CF68] via-[#2FAD70] to-[#00827A]"
        // style={{
        //   backgroundImage: `url(${vector2})`,
        //   backgroundSize: "cover",
        //   backgroundRepeat: "no-repeat",
        // }}
      >
        <h5 className="text-center ">
          Resolved <br />
          <span className="md:text-6xl"> 0</span>
        </h5>
      </div>
    </div>
  );
};

export default Banner;

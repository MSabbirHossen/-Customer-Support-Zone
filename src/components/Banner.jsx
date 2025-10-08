import React, { use, useState } from "react";

const Banner = ({ ticketPromise }) => {
  const tickets = use(ticketPromise);
  console.log(tickets.status);
  const status = tickets.status;
  console.log(status);

  const [progress, setProgress] = useState(0);
  const [resolved, setResolved] = useState(0);
  // {
  //   tickets.filter(
  //     tickets.status === "In-Progress" ? setProgress() : setResolved()
  //   );
  // }
  return (
    <div className="w-11/12 p-2 mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-10  text-white text-xl font-bold my-5">
      <div className="w-full md:w-1/2 h-[15vh] md:h-[30vh] rounded-lg flex items-center justify-center bg-gradient-to-r from-[#6530E4] via-[#7840E8] to-[#8B50ED]">
        <h5 className="text-center">
          In-progress <br />
          <span className="md:text-6xl"> {progress} </span>
        </h5>
      </div>
      <div className="w-full md:w-1/2 h-[15vh] md:h-[30vh] rounded-lg flex items-center justify-center bg-gradient-to-r from-[#54CF68] via-[#2FAD70] to-[#00827A]">
        <h5 className="text-center ">
          Resolved <br />
          <span className="md:text-6xl"> {resolved}</span>
        </h5>
      </div>
    </div>
  );
};

export default Banner;

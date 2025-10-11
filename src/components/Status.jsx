import React from "react";
import { toast } from "react-toastify";

const Status = ({ ticket }) => {
  // console.log(ticket);
  const handleComplete = ({ title }) => {
    console.log(title);
    toast(`${title} resolved.`);
  };
  return (
    <>
      <div className="p-2">
        <div className="w-full p-4 rounded-lg space-y-4 bg-white mb-1">
          <h1 className="text-lg font-semibold">{ticket.title}</h1>
          <button
            onClick={() => handleComplete(ticket.title)}
            className="btn w-full mx-auto rounded-lg bg-green-600 text-white"
          >
            Complete
          </button>
        </div>
      </div>
    </>
  );
};

export default Status;

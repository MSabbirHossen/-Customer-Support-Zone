import React from "react";
import { toast } from "react-toastify";

const Card = ({ post }) => {
  const { id, title, description, customer, priority, status, createdAt } =
    post;
  // console.log(id, title, description, customer, priority, status, createdAt);
  const handleAlert = () => {
    toast(`Issue Ticket-id: ${id}  In-progress.`);
  };
  return (
    <div className="bg-white p-5 rounded-lg space-y-1.5">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">{title}</h1>
        <button
          onClick={() => handleAlert()}
          className="btn bg-green-300 rounded-3xl px-3 py-1 flex items-center gap-1"
        >
          <div className="p-2 bg-green-700 rounded-full"></div>
          {status}
        </button>
      </div>
      <p className="text-gray-400">{description}</p>
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-10">
          <p className="text-gray-400">Ticket-id: #{id}</p>
          <p className="">{priority}</p>
        </div>
        <div className="flex justify-between items-center gap-10">
          <p className="text-gray-400">{customer}</p>
          <p className="text-gray-400">{createdAt}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;

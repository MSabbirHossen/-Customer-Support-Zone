import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import React from "react";
import { toast } from "react-toastify";

const Card = ({ post }) => {
  const { id, title, description, customer, priority, status, createdAt } =
    post;
  // console.log(id, title, description, customer, priority, status, createdAt);

  const handleAddToTaskStatus = () => {
    toast(`Issue #2510${id} is added to Task Status.`);
    console.log("The card clicked");
  };
  return (
    <div
      onClick={() => handleAddToTaskStatus()}
      className="bg-white p-5 rounded-lg space-y-1.5 cursor-pointer"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">{title}</h1>
        <div className="btn bg-green-300 rounded-3xl px-3 py-1 flex items-center gap-1">
          <div className="p-2 bg-green-700 rounded-full"></div>
          {status}
        </div>
      </div>
      <p className="text-gray-400">{description}</p>
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-8">
          <p id="id" className="text-gray-400">
            #2510{id}
          </p>
          <p className="">{priority}</p>
        </div>
        <div className="flex justify-between items-center gap-6">
          <p className="text-gray-400">{customer}</p>
          <p className="text-gray-400">
            <FontAwesomeIcon className="mr-1" icon={faCalendar} />

            {createdAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;

import React from "react";

const TaskStatus = () => {
  return (
    <div className="p-2">
      <h1 className="py-1.5 text-xl md:text-2xl font-bold">Task Status</h1>
      {/* <p>Select a ticket to add to Task Status</p> */}
      <div className="w-full p-4 rounded-lg space-y-4 bg-white mb-4">
        <h1 className="text-lg font-semibold text-left">
          Email notifications not sent
        </h1>
        <button className="btn w-full mx-auto rounded-lg bg-green-600 text-white">
          Complete
        </button>
      </div>
      <div className="w-full p-4 rounded-lg space-y-4 bg-white mb-4">
        <h1 className="text-lg font-semibold text-left">
          Email notifications not sent
        </h1>
        <button className="btn w-full mx-auto rounded-lg bg-green-600 text-white">
          Complete
        </button>
      </div>
    </div>
  );
};

export default TaskStatus;

import React from "react";

const ResolvedTasks = ({ tickets }) => {
  return (
    <div>
      <h1 className="py-1.5 text-xl md:text-2xl font-bold">Resolved Task</h1>

      {tickets.some((ticket) => ticket.status === "Resolved") ? (
        tickets
          .filter((ticket) => ticket.status === "Resolved")
          .map((ticket) => (
            <p
              key={ticket.id}
              className="p-2 mb-2 bg-white rounded-lg text-md text-center font-semibold"
            >
              {ticket.title} is resolved.
            </p>
          ))
      ) : (
        <p className="text-gray-500 italic">No resolved tasks yet.</p>
      )}
    </div>
  );
};
export default ResolvedTasks;

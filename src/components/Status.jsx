import React from "react";
import { toast } from "react-toastify";

const Status = ({
  ticket,
  // handleCompleteBtn,
  ticketStatus,
  setTicketStatus,
}) => {
  //     Clicking **Complete Button**:
  const handleCompleteBtn = (title) => {
    //  Complete Button - alert
    toast(`${title} resolved.`);

    // 1. It is **removed from Task Status**.
    if (ticket.status === "In-Progress") {
      ticket.status = "Resolved";
    }
    const newStatus = [...ticketStatus, ticket.status];
    setTicketStatus(newStatus);
  };

  // 2. It is added to the **Resolved List**.
  // 3. The **In Progress count decreases**.
  // 4. The **Resolved count increases**.
  // 5. It is removed from the **Customer Tickets list**.
  // console.log(ticket);

  const { title } = ticket;

  return (
    <>
      <div className="p-2">
        <div className="w-full p-4 rounded-lg space-y-4 bg-white mb-1">
          <h1 className="text-lg font-semibold">{title}</h1>
          <button
            onClick={() => handleCompleteBtn(title)}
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

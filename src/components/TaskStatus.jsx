import Status from "./Status";
import { toast } from "react-toastify";

const TaskStatus = ({ tickets, ticketStatus, setTicketStatus }) => {
  // const updatedTaskStatus = [...ticketStatus, ticket];
  const handleCompleteBtn = (title) => {
    // console.log(title);
    toast(`${title} resolved.`);
  };
  return (
    <div>
      <h1 className="py-1.5 text-xl md:text-2xl font-bold">Task Status</h1>
      {tickets.map(
        (ticket, id) =>
          ticket.status === "In-Progress" && (
            <Status
              key={id}
              ticket={ticket}
              ticketStatus={ticketStatus}
              setTicketStatus={setTicketStatus}
              handleCompleteBtn={handleCompleteBtn}
            ></Status>
          )
        // : (
        //   <p>Select a ticket to add to Task Status</p>
        // )
      )}
    </div>
  );
};

export default TaskStatus;

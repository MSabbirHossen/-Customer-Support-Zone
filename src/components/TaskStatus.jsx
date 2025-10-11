import Status from "./Status";

const TaskStatus = ({ tickets }) => {
  return (
    <div>
      <h1 className="py-1.5 text-xl md:text-2xl font-bold">Task Status</h1>
      {tickets.map(
        (ticket, id) =>
          ticket.status === "In-Progress" && (
            <Status key={id} ticket={ticket}></Status>
          )
        // : (
        //   <p>Select a ticket to add to Task Status</p>
        // )
      )}
      {/* {value === true ? (
        <Status value={value}></Status>
      ) : (
        <p>Select a ticket to add to Task Status</p>
      )} */}
    </div>
  );
};

export default TaskStatus;

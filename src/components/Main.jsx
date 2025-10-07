import React from "react";
import Cards from "./Cards";
import { Suspense } from "react";

const Main = ({ ticketPromise }) => {
  return (
    <div className=" p-2 flex flex-col-reverse md:flex-row justify-between items-start w-11/12 mx-auto gap-1.5">
      <div className="flex-3/4">
        <h1 className="text-xl md:text-2xl font-bold">Customer Tickets</h1>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <Cards ticketPromise={ticketPromise}></Cards>
        </Suspense>
      </div>
      <div className="flex-1/4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Task Status</h1>
          <p>Select a ticket to add to Task Status</p>
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Resolved Task</h1>
          <p>No resolved tasks yet.</p>
        </div>
      </div>
    </div>
  );
};

export default Main;

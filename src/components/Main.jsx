import React from "react";
import Cards from "./Cards";
import { Suspense } from "react";
import TaskStatus from "./TaskStatus";
import ResolvedTasks from "./ResolvedTasks";

const Main = ({ ticketPromise }) => {
  return (
    <div className="my-5 p-2 w-11/12 mx-auto gap-1.5 flex flex-col-reverse md:flex-row justify-center md:justify-between md:items-start">
      <div className="flex-3/4">
        <h1 className="text-xl md:text-3xl font-bold p-1">Customer Tickets</h1>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <Cards ticketPromise={ticketPromise}></Cards>
        </Suspense>
      </div>
      <div className="flex-1/4 text-center space-y-2">
        <TaskStatus></TaskStatus>
        <ResolvedTasks></ResolvedTasks>
      </div>
    </div>
  );
};

export default Main;

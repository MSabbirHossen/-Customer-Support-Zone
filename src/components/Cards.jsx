import React, { use } from "react";
import Card from "./Card";

const Cards = ({ ticketPromise }) => {
  const tickets = use(ticketPromise);

  return (
    <div className=" p-2 grid grid-cols-1 md:grid-cols-2 gap-4 space-x-2">
      {tickets.map((post) => (
        <Card key={post.id} post={post}></Card>
      ))}
    </div>
  );
};

export default Cards;

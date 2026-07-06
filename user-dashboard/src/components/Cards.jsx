import React from 'react';
import { FaUsers } from "react-icons/fa";
import '../styles/Cards.css';

const Cards = ({ title, count, icon }) => {
  return (
    <div className="card">

      <div className="card-icon">
      {<FaUsers size={35} color="blue" />}
      </div>

      <div className="card-info">
        <h3>{title}</h3>
        <p>{count}</p>
      </div>

    </div>
  );
};

export default Cards;
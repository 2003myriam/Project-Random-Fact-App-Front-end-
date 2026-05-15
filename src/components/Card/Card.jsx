import React from "react";
import "./Card.css";

function Card() {
  const books = [
    "Et Après...",
    "Parce que je t'aime",
    "Je reviens te chercher",
  ];

  return (
    <div className="card-wrapper">
      {books.map((book, index) => (
        <div key={index} className="card">
          {book}
        </div>
      ))}
    </div>
  );
}

export default Card;
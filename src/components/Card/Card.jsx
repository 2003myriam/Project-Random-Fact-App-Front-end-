import React from "react";
import "./Card.css";
import { Link } from "react-router-dom";

function Card() {
  const books = [
    { title: "Et Après...", path: "Etaprès" },
    { title: "Parce que je t'aime", path: "/parce-je-taime" },
    { title: "je-reviens-te-chercher", path: "/je-reviens-te-chercher" }
  ];

  return (
    <div className="card-wrapper">
      {books.map((book, index) => (
        <Link to={book.path} key={index} className="card-link">
          <div className="card">
            {book.title}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Card;
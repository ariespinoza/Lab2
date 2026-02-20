import "./Card.css";

export const Card = ({ title, date, image, description }) => {

  return (
    <div className="nasaCard">
      <img src={image} alt={title} />
      <div className="cardContent">
        <h2>{title}</h2>
        <p className="date">{date}</p>
        <p className="desc">{description}</p>
      </div>
    </div>
  );
  
};
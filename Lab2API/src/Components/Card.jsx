import "../styles/Card.css";

export const Card = ({ image, title, date, description }) => {
  
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <p className="card-date">{date}</p>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};
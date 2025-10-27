import "./FeatureCard.css";

function FeatureCard({ name, description }) {
  return (
    <div className="card">
      <p>{name}</p>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;

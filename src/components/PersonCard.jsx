function PersonCard({ name, age, occupation, image }) {
  return (
    <div className="person-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Occupation: {occupation}</p>
    </div>
  );
}
export default PersonCard;
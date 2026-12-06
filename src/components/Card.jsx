function Card() {
  const title = "Learning React";
  const text = "I am learning how to make websites with React.";

  return (

    <div className="info-card">

      <h2>{title}</h2>

      <p>{text}</p>

    </div>
    
  )
}

export default Card
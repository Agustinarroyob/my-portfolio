import meImage from './public/images/me.png'

function Home() {
  return (
    <section className="home-page content-page">
      <div className="home-copy">
        <p className="eyebrow">Welcome to my portfolio</p>
        <h1>Agustin Arroyo Bustamante</h1>
        <p className="lead">
          Hi! My name is Agustin Arroyo Bustamante. I am a senior at Oakland
          Tech. I hope to end off the year on a good note. Welcome to my
          portfolio.
        </p>
        <p className="interest-line">I enjoy playing soccer and baking.</p>
      </div>
      <img
        className="portrait"
        src={meImage}
        alt="Agustin standing in front of a Transformers display"
      />
    </section>
  )
}

export default Home

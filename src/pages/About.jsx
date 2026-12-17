import alligatorImage from './public/images/alligator.png'
import dogImage from './public/images/dog1.png'
import flowerDogImage from './public/images/dog2.png'

function About() {
  return (
    <section className="content-page">
      <div className="page-heading">
        <h1>About Agustin</h1>
      </div>
      <div className="text-card">
        <p>
          My name is Agustin. I enjoy playing soccer and baking, and I like
          finding time for both creativity and teamwork.
        </p>
        <h2>What I’m working toward</h2>
        <p>
          After high school, I want to study Economics and Public Health as an
          undergraduate. After that, I hope to pursue an MBA or a medical
          degree.
        </p>
      </div>
      <div className="photo-gallery">
        <img src={alligatorImage} alt="A small alligator figure" />
        <img src={dogImage} alt="A close-up portrait of a dog" />
        <img
          src={flowerDogImage}
          alt="A smiling white dog holding an orange flower"
        />
      </div>
    </section>
  )
}

export default About

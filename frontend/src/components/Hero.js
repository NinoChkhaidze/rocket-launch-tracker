import Photo from "./Photo";

const HERO_PHOTO = `${process.env.PUBLIC_URL}/hero.jpg`;

function Hero({ onBrowse }) {
  return (
    <section className="hero">
      <Photo src={HERO_PHOTO} alt="A Falcon 9 rocket lifting off at night" className="hero__photo" />
      <div className="hero__content">
        <h1>Explore every launch</h1>
        <button type="button" className="button" onClick={onBrowse}>Browse launches</button>
      </div>
    </section>
  );
}

export default Hero;

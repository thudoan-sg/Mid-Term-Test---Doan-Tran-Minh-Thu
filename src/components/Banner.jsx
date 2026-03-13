function Banner({ anime }) {

  if (!anime) return null;

  return (
    <div className="explore-section">

      <div className="explore-header">
        <h2>Explore</h2>
        <p>What are you gonna watch today ?</p>
      </div>

      <div className="banner">

        <img src={anime.banner} alt={anime.movieName} />

        <div className="banner-overlay"></div>

        <div className="banner-content">
          <h2>{anime.movieName}</h2>
          <p>{anime.description}</p>
        </div>

      </div>

    </div>
  );
}

export default Banner;
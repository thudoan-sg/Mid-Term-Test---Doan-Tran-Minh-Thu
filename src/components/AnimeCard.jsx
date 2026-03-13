function AnimeCard({ anime, onClick }) {

  return (
    <div className="anime-card" onClick={onClick}>

      <div className="card-image">

        <img src={anime.image} />

        <div className="card-overlay"></div>

        <div className="episode">
          Episode {anime.episode}
        </div>

      </div>

      <h3 className="movie-title">{anime.movieName}</h3>

    </div>
  );
}

export default AnimeCard;
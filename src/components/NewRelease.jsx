import AnimeCard from "./AnimeCard";

function NewRelease({ animeList, onSelectAnime }) {

  return (
    <div className="new-release">

      <h2>New Release</h2>

      <div className="movie-list">

        {animeList.map((anime) => (

          <AnimeCard
            key={anime.id}
            anime={anime}
            onClick={() => onSelectAnime(anime)}
          />

        ))}

      </div>

    </div>
  );
}

export default NewRelease;
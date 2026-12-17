import { useParams, useNavigate } from "react-router-dom";


function DramaPage({ dramas }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const drama = dramas.find((item) => item.id === Number(id));

  if (!drama) {
    return <h1>Drama not found</h1>;
  }

  return (
    <div className="drama-poster">
      <img
        src={`https://image.tmdb.org/t/p/w1280${drama.backdrop_path}`}
        className="drama-poster-img"
        alt={drama.name}
      />

      <div className="drama-gradient"></div>

      <div className="drama-poster-header">
        <p className="drama-label">FEATURED DRAMA</p>

        <h1>{drama.name}</h1>

        <div className="drama-meta">
          <span className="rating">
            ★ {drama.vote_average?.toFixed(1) || "N/A"}
          </span>

          <span>{drama.first_air_date?.slice(0, 4)}</span>

          <span>{drama.original_language?.toUpperCase()}</span>
        </div>

        <p className="drama-overview">{drama.overview}</p>

        <button
          className="watch-button"
          onClick={() => navigate(`/video/${drama.id}`)}
        >
          ▶ Watch Now
        </button>
      </div>
    </div>
  );
}

export default DramaPage;

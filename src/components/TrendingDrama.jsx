import { useRef } from "react";
import { useNavigate } from "react-router-dom";

function TrendingDrama({ dramas }) {
  const slider = useRef(null);
  const navigate = useNavigate();

  function sliderLeft() {
    slider.current.scrollBy({
      left: -700,
      behavior: "smooth",
    });
  }

  function sliderRight() {
    slider.current.scrollBy({
      left: 700,
      behavior: "smooth",
    });
  }

  return (
    <section className="trending-section">
      <div className="section-heading">
        <div>
          <p className="section-label">DISCOVER YOUR NEXT STORY</p>
          <h1>Trending Dramas</h1>
        </div>
      </div>

      <div className="trending-drama-container">
        <button
          onClick={sliderLeft}
          className="left-btn"
          aria-label="Previous dramas"
        >
          &#10094;
        </button>

        <div className="slider" ref={slider}>
          {dramas.map((drama) => (
            <div
              key={drama.id}
              className="drama-item"
              onClick={() => navigate(`/drama/${drama.id}`)}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${drama.poster_path}`}
                alt={drama.name}
                className="drama-card"
              />

              <div className="drama-card-info">
                <h3>{drama.name}</h3>
                <p>{drama.first_air_date?.slice(0, 4)}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={sliderRight}
          className="right-btn"
          aria-label="Next dramas"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}

export default TrendingDrama;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";

function DramaVideo({ dramas }) {
  const { id } = useParams();

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const drama = dramas.find((item) => item.id === Number(id));

  useEffect(() => {
    if (!drama) return;

    const controller = new AbortController();

    async function getVideos() {
      setLoading(true);
      setError("");
      setVideos([]);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/${drama.id}/videos?api_key=${import.meta.env.VITE_TMDB_API_KEY}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Unable to fetch videos");
        }

        const data = await response.json();
        setVideos(data.results || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong while loading the video.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getVideos();

    return () => controller.abort();
  }, [drama?.id]);

  if (!drama) {
    return <h1>Drama not found</h1>;
  }

  // Only select YouTube videos
  const youtubeVideos = videos.filter(
    (video) => video.site === "YouTube" && video.key,
  );

  // Prefer official trailer
  const selectedVideo =
    youtubeVideos.find((video) => video.type === "Trailer" && video.official) ||
    youtubeVideos.find((video) => video.type === "Trailer") ||
    youtubeVideos.find((video) => video.type === "Teaser") ||
    youtubeVideos[0];

  return (
    <div className="video-page">
      <div className="video-header">
        <p className="video-label">NOW PLAYING</p>

        <h1>{drama.name}</h1>

        <p className="video-description">{drama.overview}</p>
      </div>

      <div className="video-container">
        {loading ? (
          <p className="video-message">Loading video...</p>
        ) : error ? (
          <p className="video-message">{error}</p>
        ) : selectedVideo ? (
          <ReactPlayer
            src={`https://www.youtube.com/watch?v=${selectedVideo.key}`}
            controls
            playing={false}
            width="100%"
            height="100%"
          />
        ) : (
          <div className="video-message">
            <h2>Video unavailable</h2>
            <p>No YouTube trailer or teaser is available for this drama.</p>
          </div>
        )}
      </div>

      {selectedVideo && !loading && (
        <div className="video-info">
          <span>{selectedVideo.name}</span>
          <span>{selectedVideo.type}</span>
        </div>
      )}
    </div>
  );
}

export default DramaVideo;

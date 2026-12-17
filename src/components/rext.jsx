import { useParams } from "react-router-dom";

function DramaPage({ dramas }) {
  const { id } = useParams();

  const drama = dramas.find((item) => item.id === Number(id));
  if (!drama) {
    return <h2>Drama not found!</h2>;
  }

  return (
    <div>
      <h1>{drama.name}</h1>
      <img
        src={`https://image.tmdb.org/t/p/w500/${drama.poster_path}`}
        alt={drama.name}
      />
      <p>{drama.overview}</p>
    </div>
  );
}

export default DramaPage;

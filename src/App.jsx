import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/BannerHeader.jsx";
import TrendingDrama from "./components/TrendingDrama.jsx";
import DramaPage from "./components/DramaPage.jsx";
import DramaVideo from "./components/DramaVideo.jsx";

function App() {
  const [dramas, setDramas] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/discover/tv?with_original_language=ko&sort_by=vote_average.desc&vote_count.gte=100&api_key=540706045e7e6df9c046aa0c033ffebb",
    )
      .then((response) => response.json())
      .then((data) => {
        setDramas(data.results || []);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <TrendingDrama dramas={dramas} />
            </>
          }
        />

        <Route path="/drama/:id" element={<DramaPage dramas={dramas} />} />

        <Route path="/video/:id" element={<DramaVideo dramas={dramas} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

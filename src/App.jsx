import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import NewRelease from "./components/NewRelease";
import { data } from "./data/data";
import "./App.css";

function App() {

  const animeList = data.data;

  const [selectedAnime, setSelectedAnime] = useState(animeList[0]);

  return (
    <div className="container">

      <Header />

      <Banner anime={selectedAnime} />

      <NewRelease
        animeList={animeList}
        onSelectAnime={setSelectedAnime}
      />

    </div>
  );
}

export default App;
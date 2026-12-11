import { useState, useEffect } from "react";
import type { Movie, LoadStatus, ViewMode } from "./types";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const [status, setLoadStatus] = useState<LoadStatus>("loading");

  const [viewMode, setViewMode] = useState<ViewMode>("list");

  async function load() {
    setLoadStatus("loading");
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });

      if (!res.ok) throw new Error(`영화 요청 실패 (${res.status})`);

      const data: Movie[] = await res.json();
      setMovies(data);
      setLoadStatus("success");
    } catch (e) {
      console.error(e);
      setLoadStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (status === "loading") {
    return <p>"불러오는 중.."</p>;
  }

  if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <button type="button" onClick={load}>
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>MOVIE PICK</h1>
    </div>
  );
}

export default App;

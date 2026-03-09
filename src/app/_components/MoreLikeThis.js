"use client";
import { useEffect, useState } from "react";
import Moviecard from "./MovieCard";

const BASE_URL = "https://api.themoviedb.org/3";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMjI5ZmNiMGRmZTNkMzc2MWFmOWM0YjFjYmEyZTg1NiIsIm5iZiI6MTc1OTcxMTIyNy43OTAwMDAyLCJzdWIiOiI2OGUzMGZmYjFlN2Y3MjAxYjI5Y2FiYmIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.M0DQ3rCdsWnMw8U-8g5yGXx-Ga00Jp3p11eRyiSxCuY";
export default function MoreLikeThis({ id }) {
  const [movieData, setMovieData] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const upComingMovieEndPoint = `${BASE_URL}/movie/${id}/similar?language=en-US&page=1`;
      const response = await fetch(upComingMovieEndPoint, {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      setMovieData(data.results || []);
    };

    getData();
  }, [id]);

  return (
    <div className="w-full flex flex-col gap-6">
      <p>More Like This</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 w-full gap-6">
        {movieData.slice(0, 5).map((movie) => (
          <div key={movie.id} className="w-full flex justify-center lg:justify-start">
            <Moviecard
              id={movie.id}
              title={movie.title}
              rate={movie.vote_average}
              imageUrl={movie.poster_path}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

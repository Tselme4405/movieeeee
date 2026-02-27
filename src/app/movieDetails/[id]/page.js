"use client";
import Details from "@/app/_components/Details";
import Footer from "@/app/_features/Footer";
import Header from "@/app/_features/Header";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function MovieDetails() {
  const BASE_URL = "https://api.themoviedb.org/3";
  const { id } = useParams();
  const [movieData, setMovieData] = useState(null);
  const ACCESS_TOKEN = "your_token_here";

  const getData = async () => {
    const upcomingMovieEndPoint = `${BASE_URL}/movie/${id}?language=en-US`;
    const response = await fetch(upcomingMovieEndPoint, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    console.log("Data Movie Details: ", data);
    setMovieData(data);
  };

  useEffect(() => {
    getData();
  }, [id]);

  return (
    <div>
      <Header />
      <Details id={id} />
      <Footer />
    </div>
  );
}

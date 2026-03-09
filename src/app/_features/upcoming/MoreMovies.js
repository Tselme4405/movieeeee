"use client";
import Moviecard from "@/app/_components/MovieCard";

import { useEffect, useState } from "react";

import LoadingSkeleton from "./LoadingSkeleton";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const BASE_URL = "https://api.themoviedb.org/3";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMjI5ZmNiMGRmZTNkMzc2MWFmOWM0YjFjYmEyZTg1NiIsIm5iZiI6MTc1OTcxMTIyNy43OTAwMDAyLCJzdWIiOiI2OGUzMGZmYjFlN2Y3MjAxYjI5Y2FiYmIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.M0DQ3rCdsWnMw8U-8g5yGXx-Ga00Jp3p11eRyiSxCuY";

export default function MoreMovies(props) {
  const { type } = props;
  const [movieData, setMovieData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handleBack = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [type]);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        const upComingMovieEndPoint = `${BASE_URL}/movie/${type}?language=en-US&page=${currentPage}`;
        const response = await fetch(upComingMovieEndPoint, {
          headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();

        setMovieData(data.results || []);
        setTotalPages(Math.max(1, Math.min(data.total_pages || 1, 500)));
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [currentPage, type]);

  const visiblePages = Array.from(
    new Set([currentPage - 1, currentPage, currentPage + 1]),
  ).filter((pageNumber) => pageNumber > 0 && pageNumber <= totalPages);

  if (loading) {
    return (
      <div>
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="w-[1440px] max-w-[1440px] flex flex-col gap-8 text-black dark:text-white">
      <div className="flex justify-between px-[80px]">
        <p className="text-[24px]">{type.replaceAll("_", " ").toUpperCase()}</p>
      </div>
      <div className="grid grid-cols-5 max-w-[1440px] w-[1440px] px-[80px] gap-[32px]">
        {movieData.map((movie) => (
          <Moviecard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            rate={movie.vote_average}
            imageUrl={movie.poster_path}
          />
        ))}
      </div>
      <div className="text-black dark:text-white">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  handleBack();
                }}
                className={
                  currentPage === 1 ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>
            {visiblePages.map((pageNumber) => (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  href="#"
                  isActive={currentPage === pageNumber}
                  onClick={(event) => {
                    event.preventDefault();
                    handlePageChange(pageNumber);
                  }}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  handleNext();
                }}
                className={
                  currentPage === totalPages
                    ? "pointer-events-none opacity-50"
                    : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

import { useRouter } from "next/navigation";
import { Star } from "../_icons/Star";

export default function Moviecard({ rate, title, imageUrl, id }) {
  const router = useRouter();

  const HandleMovieDetails = () => {
    router.push(`/movieDetails/${id}`);
  };

  return (
    <div
      onClick={HandleMovieDetails}
      className="h-[430px] w-full max-w-[229px] flex flex-col overflow-hidden rounded-lg cursor-pointer"
    >
      <div className="rounded-lg overflow-hidden">
        <div className="w-full h-[340px] bg-gray-200 dark:bg-gray-800">
          {imageUrl ? (
            <img
              src={`https://image.tmdb.org/t/p/original${imageUrl}`}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : null}
        </div>
        <div className="flex flex-col justify-between p-[8px] bg-gray-100 dark:bg-gray-900 text-black dark:text-white min-h-[90px]">
          <div className="flex items-center gap-1">
            <Star />
            <div className="flex">
              <p>{rate}</p>
              <p className="text-gray-500 dark:text-gray-400">/10</p>
            </div>
          </div>
          <p className="text-sm leading-5 overflow-hidden text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}

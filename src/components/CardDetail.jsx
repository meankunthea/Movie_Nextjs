import { getAllMovieService } from "@/Service/movieservice";
import { data } from "autoprefixer";
import Link from "next/link";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const CardDetail = async () => {
  const response = await getAllMovieService();
  const movie = response.payload;
  return (
    <>
      <p className="bold text-white ml-3 mt-3">All Movies &gt;</p>
      <div className="ml-10 overflow-x-scroll w-[95%]">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-screen"
        >
          <CarouselContent>
            {movie.map((moviesData) => (
              <CarouselItem
                key={moviesData.moive_id}
                className="md:basis-[333px] lg:basis-[333px]"
              >
                <Link href={`/view_detail_movies/${moviesData.movie_id}`}>
                  <div
                    key={moviesData.movie_id}
                    className="card w-80 bg-white shadow-xl rounded-xl mt-5"
                  >
                    <figure className="px-5 pt-5">
                      <img
                        src={
                          moviesData.image ||
                          "https://th.bing.com/th/id/R.f5465a93d1d997bfe0a3d0389ac28a6c?rik=upZXnGywgAlDXA&pid=ImgRaw&r=0"
                        }
                        alt={moviesData.movie_title}
                        className="rounded-xl"
                      />
                    </figure>
                    <div className="card-body items-center text-center px-5 pb-2">
                      <h2 className="mt-4 card-title line-clamp-1 text-xl font-bold">
                        {moviesData.movie_title}
                      </h2>
                      <p className="mt-3 mb-3 line-clamp-2">
                        {moviesData.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* <p className=" bold text-white ml-3 mt-3">Action Movie &gt;</p>
      <div className="ml-10 overflow-x-scroll w-[95%] ">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-screen"
        >
          <CarouselContent>
            {movie
              .filter((movieData) => movieData.genre === "Action")
              .map((moviesData) => (
                <CarouselItem
                  key={moviesData.moive_id}
                  className="md:basis-[333px] lg:basis-[333px]"
                >
                  <Link href={`/view_detail_movies/${moviesData.movie_id}`}>
                    <div
                      key={moviesData.movie_id}
                      className="card w-80 bg-white shadow-xl rounded-xl mt-5"
                    >
                      <figure className="px-5 pt-5">
                        <img
                          src={
                            moviesData.image ||
                            "https://th.bing.com/th/id/R.f5465a93d1d997bfe0a3d0389ac28a6c?rik=upZXnGywgAlDXA&pid=ImgRaw&r=0"
                          }
                          alt={moviesData.movie_title}
                          className="rounded-xl"
                        />
                      </figure>
                      <div className="card-body items-center text-center px-5 pb-2">
                        <h2 className="mt-4 card-title line-clamp-1 text-xl font-bold">
                          {moviesData.movie_title}
                        </h2>
                        <p className="mt-3 mb-3 line-clamp-2">
                          {moviesData.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>

      <p className=" bold text-white ml-3 mt-3">Drama Movie &gt;</p>
      <div className="ml-10 overflow-x-scroll w-[95%] ">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-screen"
        >
          <CarouselContent>
            {movie
              .filter((movieData) => movieData.genre === "Drama")
              .map((moviesData) => (
                <CarouselItem
                  key={moviesData.moive_id}
                  className="md:basis-[333px] lg:basis-[333px]"
                >
                  <Link href={`/view_detail_movies/${moviesData.movie_id}`}>
                    <div
                      key={moviesData.movie_id}
                      className="card w-80 bg-white shadow-xl rounded-xl mt-5"
                    >
                      <figure className="px-5 pt-5">
                        <img
                          src={
                            moviesData.image ||
                            "https://th.bing.com/th/id/R.f5465a93d1d997bfe0a3d0389ac28a6c?rik=upZXnGywgAlDXA&pid=ImgRaw&r=0"
                          }
                          alt={moviesData.movie_title}
                          className="rounded-xl"
                        />
                      </figure>
                      <div className="card-body items-center text-center px-5 pb-2">
                        <h2 className="mt-4 card-title line-clamp-1 text-xl font-bold">
                          {moviesData.movie_title}
                        </h2>
                        <p className="mt-3 mb-3 line-clamp-2">
                          {moviesData.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>


      <p className=" bold text-white ml-3 mt-3">Science Fiction Movie &gt;</p>
      <div className="ml-10 overflow-x-scroll w-[95%] ">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-screen"
        >
          <CarouselContent>
            {movie
              .filter((movieData) => movieData.genre === "Science Fiction")
              .map((moviesData) => (
                <CarouselItem
                  key={moviesData.moive_id}
                  className="md:basis-[333px] lg:basis-[333px]"
                >
                  <Link href={`/view_detail_movies/${moviesData.movie_id}`}>
                    <div
                      key={moviesData.movie_id}
                      className="card w-80 bg-white shadow-xl rounded-xl mt-5"
                    >
                      <figure className="px-5 pt-5">
                        <img
                          src={
                            moviesData.image ||
                            "https://th.bing.com/th/id/R.f5465a93d1d997bfe0a3d0389ac28a6c?rik=upZXnGywgAlDXA&pid=ImgRaw&r=0"
                          }
                          alt={moviesData.movie_title}
                          className="rounded-xl"
                        />
                      </figure>
                      <div className="card-body items-center text-center px-5 pb-2">
                        <h2 className="mt-4 card-title line-clamp-1 text-xl font-bold">
                          {moviesData.movie_title}
                        </h2>
                        <p className="mt-3 mb-3 line-clamp-2">
                          {moviesData.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>


      <p className=" bold text-white ml-3 mt-3">Crime Movie &gt;</p>
      <div className="ml-10 overflow-x-scroll w-[95%] ">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-screen"
        >
          <CarouselContent>
            {movie
              .filter((movieData) => movieData.genre === "Crime")
              .map((moviesData) => (
                <CarouselItem
                  key={moviesData.moive_id}
                  className="md:basis-[333px] lg:basis-[333px]"
                >
                  <Link href={`/view_detail_movies/${moviesData.movie_id}`}>
                    <div
                      key={moviesData.movie_id}
                      className="card w-80 bg-white shadow-xl rounded-xl mt-5"
                    >
                      <figure className="px-5 pt-5">
                        <img
                          src={
                            moviesData.image ||
                            "https://th.bing.com/th/id/R.f5465a93d1d997bfe0a3d0389ac28a6c?rik=upZXnGywgAlDXA&pid=ImgRaw&r=0"
                          }
                          alt={moviesData.movie_title}
                          className="rounded-xl"
                        />
                      </figure>
                      <div className="card-body items-center text-center px-5 pb-2">
                        <h2 className="mt-4 card-title line-clamp-1 text-xl font-bold">
                          {moviesData.movie_title}
                        </h2>
                        <p className="mt-3 mb-3 line-clamp-2">
                          {moviesData.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div> */}
    </>
  );
};

export default CardDetail;

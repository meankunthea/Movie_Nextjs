import { getById } from "@/Service/movieservice";
import Navbar from "@/components/Navbar";

const MovieDetail = async ({ params }) => {
  const data = await getById(params.id);
  const movie = data.payload;
  const rating = movie.rating;
  return (
    <main className="w-screen h-screen bg-black ">
        <Navbar/>
      <div class=" dark:bg-gray-800 py-8 pt-14">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row -mx-4">
            <div class="md:flex-1 px-4">
              <div class=" w-[700px] rounded-lg bg-gray-300 dark:bg-gray-700 mb-4">
                <img
                  class="w-full h-full object-cover"
                  src={movie.image}
                  alt="Product Image"
                />
              </div>
            </div>
            <div class="md:flex-1 px-4">
              <h2 class="text-2xl font-bold text-white mb-2">
                {movie.director}
              </h2>
              <div class="flex ">
                <div class="mr-4">
                  <span class="text-white">{movie.runtime} minute</span> <br />
                  <span class="text-white">
                    <i>{movie.genre}</i>
                  </span>
                </div>
              </div>


              <div className="flex mb-4">
                <div className="mr-4">
                  
                  <div className="flex">
                    {[...Array(5)].map((_, index) => (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className={`w-6 h-6 ${
                          index < rating ? "text-yellow-600" : "text-gray-500"
                        }`}
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>


              <div>
                <h2 className="text-xl font-bold text-white">
                  {movie.movie_title} ( {movie.released_year} )
                </h2>
                <p class="text-white text-sm mt-2">{movie.description}</p>
              </div>
              <div className="mt-10 text-white">
                <p>{movie.posted_at}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MovieDetail;

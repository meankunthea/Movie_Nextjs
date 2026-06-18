import Navbar from "@/components/Navbar";
import CardDetail from "@/components/CardDetail";
import MovieCategory from "@/components/MovieCategory";

const ViewDetail = () => {
  return ( 
    <main>
      <div className="relative  w-screen h-screen">
        <img src="/image/bg.jpg" className="w-screen h-screen" alt="" />
        <div className="absolute top-0">
          <Navbar />
        </div>
      </div>
          <CardDetail />
          <MovieCategory/>
    </main>
  );
}
 
export default ViewDetail;
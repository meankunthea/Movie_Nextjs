
export async function getAllMovieService (){
    const res = await fetch('https://movie-api-get-only-bmc3.vercel.app/api');
    const data = await res.json();
    return data;
};


export async function getById(id){
    const res = await fetch(`https://movie-api-get-only-bmc3.vercel.app/api/${id}`);
    const data = await res.json();
    return data;
};

export async function getByGenre(genre) {
    const res = await fetch(`https://movie-api-get-only-bmc3.vercel.app/api/genre/${genre}`);
    const data = await res.json();
    console.log("Data : ", data)
    return data;
}
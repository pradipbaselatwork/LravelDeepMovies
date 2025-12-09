import React, { useState } from 'react';
import Search from "./components/search";

const API_BASE_URL = 'https://api.themoviedb.org/3';
CONST API_KEY = import.meta.env.VITE_TMTB_API_KEY;

const API_OPTIONS = {
   method:'GET',
   headers:{
      accept:'appliccation/json',
      Authorization:`Bearer ${API_KEY}`,
   }
}


const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const fectchMovies = async() => {
    try{

    }catch(error){
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later.');
    }
  }

  useEffect(() => {

  }, []);

  return (
    <main>
      <div className="pattern"></div>
      <div className="wrapper">
        <header>
          <img src="/hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>

        <section className="all-movies">
           <h2>All Movies</h2>
           {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        </section>

        <Search  searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
         <h2 className="text-white">{searchTerm}</h2>
      </div>
    </main>
  );
};

export default App;

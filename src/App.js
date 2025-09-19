import React, { lazy, Suspense, useState, useEffect } from 'react';
import './App.css';
import requests from './requests';
import Banner from './Banner';
import Nav from './Nav';
import Intro from './Intro';

const LazyRow = lazy(() => import('./Row'));

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000); // Show intro for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      {showIntro ? (
        <Intro />
      ) : (
        <Suspense fallback={<div>Loading Rows...</div>}>
          <Nav />
          <Banner />
          <LazyRow title="NEBULA ORIGINALS" fetchUrl={requests.fetchNetflixOriginals} isLargeRow />
          <LazyRow title="Trending Now" fetchUrl={requests.fetchTrending} />
          <LazyRow title="Top Rated" fetchUrl={requests.fetchTopRated} />
          <LazyRow title="Action Movies" fetchUrl={requests.fetchActionMovies} />
          <LazyRow title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
          <LazyRow title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
          <LazyRow title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
          <LazyRow title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
        </Suspense>
      )}
    </div>
  );
}

export default App;

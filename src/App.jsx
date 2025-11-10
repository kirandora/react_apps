import "./css/App.css";
import NavBar from "./components/NavBar";
import Favorites from "./Pages/Favorites";
//import MovieCard from "./components/MovieCard";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

/*
<>
    <>
      
    </>
  );
}

export default App;

/*
<>
      <MovieCard movie={{ title: "Kiran's Film", release_date: "2023" }} />
      <MovieCard movie={{ title: "Ravi's Film", release_date: "2024" }} />
</>

//Conditional Rendering

const movieNumber = 1;

  return (
    <>
      {movieNumber === 1 ? (
        <MovieCard movie={{ title: "Kiran's Film", release_date: "2023" }} />
      ) : (
        <MovieCard movie={{ title: "Ravi's Film", release_date: "2024" }} />
      )}
    </>
  );
*/

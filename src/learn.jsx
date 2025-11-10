import "./App.css";
import MovieCard from "./components/MovieCard";

function App() {
  return (
    <>
      <Text display="Whats up" />
      <Text display="Hello World" />
    </>
  );
}

function Text({ display }) {
  return (
    <div>
      <p>{display}</p>
    </div>
  );
}

export default App;

import './App.css';

function Card() {
  return (
    <div className="card">

      <h1>Thibaut Courtois</h1>

      <img
        src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSR0Fg1g7iS8xXATWke2OhRl7mMNgMf7ZEihk0vqSpbN2J822qOwNTHZpBexHiyxaB9RLv22bmZ4YqYR_U59-A5DzU6vJqgpyfrKmXJZLd6yyHqBN8pxx-qdwWNJC1dLxgaQE0WPu1vKqg&s=19"
        alt="Thibaut Courtois"
      />

      <p>Time: Real Madrid</p>
      <p>Posição: Goleiro</p>
      <p>Numero: #1</p>
      <p>Idade: 34</p>

      <button>Ver Perfil</button>

    </div>
  );
}

function App() {
  return (
    <div className="app">

      <Card />
      <Card />
      <Card />

    </div>
  );
}

export default App;
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const name = "Илья";

  const image = {
    src: "https://picsum.photos/300",
    alt: "Випадкове зображення",
  };

  const favoriteSite = {
    siteName: "Google",
    url: "https://www.google.com/",
  };

  const a = 10;
  const b = 20;
  const sum = a + b;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div>
      <h1>{name}</h1>

      <p>Ласкаво просимо до нашого сайту!</p>

      <img src={image.src} alt={image.alt} />

      <p>
        Улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank">
          {favoriteSite.siteName}
        </a>
      </p>

      <p>Сума чисел: {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import "./App.css";
import glassesData from "./data";

function App() {
  const [selectedGlasses, setSelectedGlasses] = useState(null);

  return (
    <div className="app">
      <h2 className="title">TRY GLASSES APP ONLINE</h2>

      {/* 2 model: trái có kính, phải không có kính */}
      <div className="model-container">
        <div className="model">
          <img
            src="/glassesImage/model.jpg"
            alt="model"
            className="model-img"
          />
          {selectedGlasses && (
            <>
              <img
                src={selectedGlasses.img}
                alt="glasses"
                className="glasses-overlay"
              />
              <div className="glasses-info">
                <h5>{selectedGlasses.name}</h5>
                <p>{selectedGlasses.desc}</p>
              </div>
            </>
          )}
        </div>

        <div className="model">
          <img
            src="/glassesImage/model.jpg"
            alt="model"
            className="model-img"
          />
        </div>
      </div>

      {/* Danh sách kính */}
      <div className="glasses-list">
        {glassesData.map((g) => (
          <img
            key={g.id}
            src={g.img}
            alt={g.name}
            onClick={() => setSelectedGlasses(g)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

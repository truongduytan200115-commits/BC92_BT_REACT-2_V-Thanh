import React, { useState } from "react";
import dataGlasses from "../data/dataGlasses.json";

const model = "../public/glassesImage/model.jpg";
const bg = "../public/glassesImage/background.jpg";


export default function TryGlasses() {
  // 🔹 STATE kính đang chọn
  const [glasses, setGlasses] = useState(dataGlasses[0]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        padding: 30,
      }}
    >
      <h2 style={{ textAlign: "center", color: "#fff" }}>
        TRY GLASSES APP ONLINE
      </h2>

      {/* MODEL */}
      <div style={{ display: "flex", justifyContent: "center", gap: 50 }}>
        {/* Model có kính */}
        <div style={{ position: "relative" }}>
          <img src={model} alt="model" width={250} />

          {/* KÍNH */}
          <img
            src={glasses.img}
            alt={glasses.name}
            style={{
              position: "absolute",
              top: 75,
              left: 55,
              width: 140,
              opacity: 0.85,
            }}
          />

          {/* INFO */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              background: "rgba(255, 166, 0, 0.18)",
              padding: 10,
            }}
          >
            <h4>{glasses.name}</h4>
            <p>Price: ${glasses.price}</p>
            <p>{glasses.desc}</p>
          </div>
        </div>

        {/* Model gốc */}
        <img src={model} alt="model" width={250} />
      </div>

      {/* DANH SÁCH KÍNH */}
      <div
        style={{
          marginTop: 30,
          background: "#fff",
          padding: 20,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 15,
        }}
      >
        {dataGlasses.map((item) => (
            <img
                key={item.id}
                src={item.img}
                alt={item.name}
                width={80}
                onClick={() => setGlasses(item)}
                style={{ cursor: "pointer" }}
            />
        ))}

      </div>
    </div>
  );
}

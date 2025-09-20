import React from "react";

const heartUrl = "https://img.lovepik.com/png/20231108/two-cute-hearts-in-a-line-coloring-page-outline-sketch_527446_wh860.png";

export default function HomePage() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "40px"
    }}>
      <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
        <img src={heartUrl} alt="Coração" width={40} height={40} />
        <img src={heartUrl} alt="Coração" width={40} height={40} />
        <img src={heartUrl} alt="Coração" width={40} height={40} />
      </div>
      <h1 style={{ fontSize: 32, color: "#d32f2f", textAlign: "center" }}>
        Aline & José Auguto Forever
      </h1>
      <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
        <img src={heartUrl} alt="Coração" width={40} height={40} />
        <img src={heartUrl} alt="Coração" width={40} height={40} />
        <img src={heartUrl} alt="Coração" width={40} height={40} />
      </div>
    </div>
  );
}
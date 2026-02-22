
import React, { useState } from "react";

export default function App() {
  const [points, setPoints] = useState(0);

  return (
    <div style={{padding:40}}>
      <h1>Phone-Free Side Quests</h1>
      <p>Points: {points}</p>

      <button onClick={() => setPoints(points + 25)}>+25 Quest</button>
      <button onClick={() => setPoints(points + 50)} style={{marginLeft:10}}>+50 Quest</button>
      <button onClick={() => setPoints(points + 100)} style={{marginLeft:10}}>+100 Quest</button>

      <p style={{marginTop:30}}>Deploy this app and install it on your iPhone Home Screen 🎮</p>
    </div>
  );
}

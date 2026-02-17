import React, { useState } from "react";

const Backlog = () => {
  const [backlog, setBacklog] = useState([]);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setBacklog([...backlog, input.trim()]);
    setInput("");
  };

  return (
    <div>
      <div>
        <h1>David's Back Log</h1>
        <p>Welcome to my back log! Here, I will keep track of all the games I have currently in my backlog, as well as any new games I acquire. This will help me stay organized and motivated to play through my collection. Feel free to check back regularly for updates on my progress and new additions to the backlog!</p>
        <p>In addition to keeping track of my backlog, I also plan to share my thoughts and reviews on the games I play. This will allow me to reflect on my gaming experiences and provide insights for others who may be interested in trying out these titles. Stay tuned for updates on my progress and feel free to share your own backlog or recommendations in the comments!</p>
      </div>
      <div>
        <h2>Current Backlog</h2>
        <div>
          <h2>Current Backlog</h2>
          <div>
            {backlog.length === 0 ? (
              <div>No games in backlog yet.</div>
            ) : (
              backlog.map((game, idx) => <div key={idx}>{game}</div>)
            )}
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter game title"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>
      </div>
    </div>
  );
}

export default Backlog;
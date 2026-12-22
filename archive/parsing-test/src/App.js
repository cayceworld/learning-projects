import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import logo from "./logo.svg";
import "./App.css";

function App() {
  const [links, setLinks] = useState([]);
  const [linkCount, setLinkCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const maxLinks = 288; // change this limit if you want to test with more links

  const generateLinks = () => {
    if (linkCount >= maxLinks) {
      return;
      // remove this condition if you don't need a limit
    }

    setIsLoading(true);

    setTimeout(() => {
      const newLinks = Array.from({ length: 24 }, () => ({
        id: uuidv4(),
        url: `https://example.com/${Math.random()}`,
      }));

      setLinks(newLinks);
      setLinkCount(linkCount + newLinks.length);
      setIsLoading(false);
    }, 1000); // change this delay if necessary
  };

  useEffect(() => {
    generateLinks();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        {isLoading ? (
          <img src={logo} className="App-logo" alt="logo" />
        ) : (
          links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Link {link.id}
            </a>
          ))
        )}
        <button onClick={generateLinks}>Generate new links</button>
      </header>
    </div>
  );
}

export default App;

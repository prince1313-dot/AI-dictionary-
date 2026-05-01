import React, { useState } from "react";

const DictionaryApp = () => {
  const [word, setWord] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const fetchMeaning = async () => {
    if (!word) return;

    try {
      setError("");
      setResult(null);

      const res = await fetch(`http://localhost:5000/api/word/${word}`);
      if (!res.ok) throw new Error("Word not found");

      const data = await res.json();
      setResult(data); 
    } catch (err) {
      setError("No meaning found! Try another word.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMeaning();
  };

  return (
    <div className="container">
      <h1>📖 Dictionary</h1>
      <h2>Find the meaning of your word</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a word..."
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>{result.word}</h2>
          <p>
            <strong>Phonetic: </strong>
            {result.phonetic || result.phonetics?.[0]?.text || "N/A"}
          </p>

          {result.phonetics?.[0]?.audio && (
            <button onClick={() => new Audio(result.phonetics[0].audio).play()}>
              🔊 Play Pronunciation
            </button>
          )}

          {result.meanings?.map((meaning, idx) => (
            <div key={idx}>
              <p>
                <strong>Part of Speech:</strong> {meaning.partOfSpeech}
              </p>
              <ul>
                {meaning.definitions.slice(0, 2).map((def, i) => (
                  <li key={i}>
                    {def.definition}
                    {def.example && (
                      <p>
                        <em>Example: {def.example}</em>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {meaning.synonyms?.length > 0 && (
                <p>
                  <strong>Synonyms:</strong>{" "}
                  {meaning.synonyms.slice(0, 3).join(", ")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DictionaryApp;

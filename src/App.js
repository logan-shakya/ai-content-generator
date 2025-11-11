import React, { useState } from "react";
import { generateContent } from "./services/api";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    console.log("button handles.");
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const generatedContent = await generateContent(prompt);
      setResult(generatedContent);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "50px auto", textAlign: "center" }}>
      <h1>AI Content Generator</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="5"
          style={{ width: "100%", padding: "10px" }}
          placeholder="Enter a prompt (e.g. Write a motivation tweet about AI..)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !prompt}
          style={{ marginTop: "10px", padding: "10px 20px" }}
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>
      </form>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {result && (
        <div
          style={{
            marginTop: "20px",
            textAlign: "left",
            padding: "15",
            border: "1px solid #ccc",
            borderRadius: "5px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h2>Generated Content:</h2>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;

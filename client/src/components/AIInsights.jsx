import { useEffect, useState } from "react";
import { aiAPI, errorMessage } from "../services/api";
import GlassCard from "./GlassCard";

// Reveals text word by word.
const Typewriter = ({ text }) => {
  const [n, setN] = useState(0);
  const words = text.split(" ");
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((c) => (c >= words.length ? c : c + 1)), 45);
    return () => clearInterval(id);
  }, [text]);
  return <p className="insight-text">{words.slice(0, n).join(" ")}<span className="caret" /></p>;
};

const AIInsights = ({ refreshKey }) => {
  const [insight, setInsight] = useState("");
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Data changed since the last insight -> mark it stale.
  useEffect(() => {
    setInsight("");
  }, [refreshKey]);

  const fetchInsight = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await aiAPI.insights();
      setInsight(data.insight);
      setSource(data.source);
    } catch (err) {
      setError(errorMessage(err, "Could not generate insight right now."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="insight">
      <div className="insight-head">
        <span className="pill">✨ AI Insight</span>
        <button className="btn btn-glass" onClick={fetchInsight} disabled={loading}>
          {loading ? "Analyzing…" : insight ? "Refresh" : "Generate insight"}
        </button>
      </div>
      {insight ? (
        <Typewriter text={insight} />
      ) : (
        <p className="muted">Get a quick read on your spending patterns.</p>
      )}
      {error && <p className="error-text">{error}</p>}
      {source === "fallback" && insight && (
        <p className="hint">Rule-based summary. Add GEMINI_API_KEY on the server for richer AI insights.</p>
      )}
    </GlassCard>
  );
};

export default AIInsights;

import { useState } from "react";
import { expenseAPI, aiAPI, errorMessage } from "../services/api";
import { CATEGORIES, CATEGORY_META } from "../constants";
import GlassCard from "./GlassCard";

const ExpenseForm = ({ onAdded }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Others");
  const [categorySource, setCategorySource] = useState("manual");
  const [notes, setNotes] = useState("");
  const [suggesting, setSuggesting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const suggest = async () => {
    if (!title) return;
    setSuggesting(true);
    try {
      const { data } = await aiAPI.categorize({ title, notes });
      setCategory(data.category);
      setCategorySource("ai");
    } catch {
      /* manual selection still works */
    } finally {
      setSuggesting(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim() || amount === "") {
      setError("Title and amount are required.");
      return;
    }
    setSubmitting(true);
    try {
      await expenseAPI.add({ title: title.trim(), amount: Number(amount), category, categorySource, notes });
      setTitle("");
      setAmount("");
      setCategory("Others");
      setCategorySource("manual");
      setNotes("");
      onAdded();
    } catch (err) {
      setError(errorMessage(err, "Could not add expense."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <GlassCard>
      <h3>Add an expense</h3>
      <form onSubmit={submit} className="form">
        <label>
          <span className="field-label">Title</span>
          <input type="text" placeholder="e.g. Swiggy dinner" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
        </label>
        <label>
          <span className="field-label">Amount (₹)</span>
          <input type="number" min="0" step="0.01" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>

        <div>
          <span className="field-label">Category {categorySource === "ai" && <em className="ai-badge">AI suggested</em>}</span>
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                key={c}
                className={`chip ${category === c ? "active" : ""}`}
                style={{ "--chip": CATEGORY_META[c].color }}
                onClick={() => {
                  setCategory(c);
                  setCategorySource("manual");
                }}
              >
                {CATEGORY_META[c].icon} {c}
              </button>
            ))}
          </div>
        </div>

        <label>
          <span className="field-label">Notes (optional)</span>
          <input type="text" placeholder="Anything to remember this by" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300} />
        </label>

        {error && <span className="error-text">{error}</span>}
        <div className="row">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Adding…" : "Add expense"}
          </button>
          <button type="button" className="btn btn-glass" onClick={suggest} disabled={!title || suggesting}>
            {suggesting ? "Thinking…" : "✨ Suggest category"}
          </button>
        </div>
      </form>
    </GlassCard>
  );
};

export default ExpenseForm;

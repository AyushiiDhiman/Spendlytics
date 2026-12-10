import { useMemo, useState } from "react";
import GlassCard from "./GlassCard";
import { CATEGORIES, CATEGORY_META, money } from "../constants";

const SORTS = {
  newest: (a, b) => new Date(b.date) - new Date(a.date),
  oldest: (a, b) => new Date(a.date) - new Date(b.date),
  highest: (a, b) => b.amount - a.amount,
  lowest: (a, b) => a.amount - b.amount,
};

const exportCsv = (rows) => {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [["Date", "Title", "Category", "Amount", "Notes"].join(",")].concat(
    rows.map((e) => [new Date(e.date).toISOString().slice(0, 10), e.title, e.category, e.amount, e.notes].map(esc).join(","))
  );
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "spendlytics-expenses.csv" });
  a.click();
  URL.revokeObjectURL(url);
};

const ExpenseList = ({ expenses, onDelete, category, onCategory }) => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expenses
      .filter((e) => category === "All" || e.category === category)
      .filter((e) => !q || `${e.title} ${e.notes}`.toLowerCase().includes(q))
      .sort(SORTS[sort]);
  }, [expenses, query, sort, category]);

  const visibleTotal = visible.reduce((s, e) => s + e.amount, 0);

  return (
    <GlassCard>
      <div className="insight-head">
        <h3>Expenses</h3>
        <button className="btn btn-glass" onClick={() => exportCsv(visible)} disabled={!visible.length}>⬇ Export CSV</button>
      </div>

      <div className="toolbar">
        <input type="search" placeholder="Search expenses…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="highest">Highest amount</option>
          <option value="lowest">Lowest amount</option>
        </select>
      </div>

      <div className="chips">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            className={`chip ${category === c ? "active" : ""}`}
            style={{ "--chip": CATEGORY_META[c]?.color || "#e2e8f0" }}
            onClick={() => onCategory(c)}
          >
            {CATEGORY_META[c]?.icon} {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="muted empty">{expenses.length ? "No expenses match your filters." : "No expenses yet. Add your first one to get started."}</p>
      ) : (
        <>
          <div className="list">
            {visible.map((e) => (
              <div className="expense-row" key={e._id}>
                <span className="avatar" style={{ background: `${CATEGORY_META[e.category]?.color}33`, color: CATEGORY_META[e.category]?.color }}>
                  {CATEGORY_META[e.category]?.icon}
                </span>
                <div className="grow">
                  <div className="row-title">{e.title}</div>
                  <div className="row-sub">
                    {new Date(e.date).toLocaleDateString()} · {e.category}
                    {e.categorySource === "ai" && " · AI"}
                    {e.notes && ` · ${e.notes}`}
                  </div>
                </div>
                <span className="mono amount">{money(e.amount)}</span>
                <button className="delete-btn" onClick={() => onDelete(e)} title="Delete expense" aria-label={`Delete ${e.title}`}>✕</button>
              </div>
            ))}
          </div>
          <div className="list-foot">
            <span>{visible.length} shown</span>
            <span className="mono">{money(visibleTotal)}</span>
          </div>
        </>
      )}
    </GlassCard>
  );
};

export default ExpenseList;

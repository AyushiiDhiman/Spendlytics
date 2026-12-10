import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import GlassCard from "./GlassCard";
import { CATEGORY_META, money } from "../constants";

const tooltipStyle = {
  background: "rgba(15,20,40,0.85)",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: 12,
  color: "#fff",
  backdropFilter: "blur(8px)",
};

const ExpenseChart = ({ byCategory, byMonth, activeCategory, onPickCategory }) => {
  const [view, setView] = useState("category");
  const categoryData = Object.entries(byCategory || {}).map(([name, value]) => ({ name, value }));
  const monthData = Object.entries(byMonth || {})
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, total]) => ({ month, total }));

  return (
    <GlassCard>
      <div className="insight-head">
        <h3>Spending breakdown</h3>
        <div className="seg">
          <button className={view === "category" ? "active" : ""} onClick={() => setView("category")}>Category</button>
          <button className={view === "month" ? "active" : ""} onClick={() => setView("month")}>Monthly</button>
        </div>
      </div>

      {categoryData.length === 0 ? (
        <p className="muted empty">Charts appear once you log some expenses.</p>
      ) : view === "category" ? (
        <>
          <div style={{ height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={3} stroke="none"
                  onClick={(d) => onPickCategory(activeCategory === d.name ? "All" : d.name)} style={{ cursor: "pointer" }}>
                  {categoryData.map((d) => (
                    <Cell key={d.name} fill={CATEGORY_META[d.name]?.color}
                      opacity={activeCategory === "All" || activeCategory === d.name ? 1 : 0.25} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => money(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="hint center">Click a slice to filter the list below.</p>
        </>
      ) : (
        <div style={{ height: 250 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#cbd5e1" }} stroke="rgba(255,255,255,0.2)" />
              <YAxis tick={{ fontSize: 11, fill: "#cbd5e1" }} stroke="rgba(255,255,255,0.2)" />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.06)" }} formatter={(v) => money(v)} />
              <Bar dataKey="total" fill="#8b9cff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
};

export default ExpenseChart;

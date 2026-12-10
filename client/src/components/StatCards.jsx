import GlassCard from "./GlassCard";
import CountUp from "./CountUp";
import { CATEGORY_META, money } from "../constants";

const StatCards = ({ expenses, summary }) => {
  const thisMonthKey = new Date().toISOString().slice(0, 7);
  const thisMonth = summary.byMonth?.[thisMonthKey] || 0;
  const top = Object.entries(summary.byCategory || {}).sort((a, b) => b[1] - a[1])[0];
  const avg = expenses.length ? summary.totalAmount / expenses.length : 0;

  return (
    <div className="stats">
      <GlassCard className="stat">
        <span className="stat-label">Total spent</span>
        <span className="stat-value mono"><CountUp value={summary.totalAmount} format={money} /></span>
      </GlassCard>
      <GlassCard className="stat">
        <span className="stat-label">This month</span>
        <span className="stat-value mono"><CountUp value={thisMonth} format={money} /></span>
      </GlassCard>
      <GlassCard className="stat">
        <span className="stat-label">Avg. per expense</span>
        <span className="stat-value mono"><CountUp value={avg} format={money} /></span>
      </GlassCard>
      <GlassCard className="stat">
        <span className="stat-label">Top category</span>
        <span className="stat-value">
          {top ? `${CATEGORY_META[top[0]]?.icon || ""} ${top[0]}` : "—"}
        </span>
      </GlassCard>
    </div>
  );
};

export default StatCards;

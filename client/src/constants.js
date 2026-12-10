export const CATEGORIES = ["Travel", "Food", "Shopping", "Bills", "Entertainment", "Others"];

export const CATEGORY_META = {
  Travel: { color: "#5eead4", icon: "✈️" },
  Food: { color: "#fbbf24", icon: "🍜" },
  Shopping: { color: "#f472b6", icon: "🛍️" },
  Bills: { color: "#60a5fa", icon: "🧾" },
  Entertainment: { color: "#c084fc", icon: "🎬" },
  Others: { color: "#a3b3c9", icon: "✨" },
};

export const money = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

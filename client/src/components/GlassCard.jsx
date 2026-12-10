// Glass panel with a cursor-following specular highlight.
const GlassCard = ({ className = "", children, ...rest }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className={`glass ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </div>
  );
};

export default GlassCard;

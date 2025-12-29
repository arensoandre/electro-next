export default function StatsCard({ title, value, icon, color }) {
  const getColorClass = (color) => {
    switch (color) {
      case 'blue': return 'icon-blue';
      case 'green': return 'icon-green';
      case 'orange': return 'icon-orange';
      case 'red': return 'icon-red';
      default: return 'icon-blue';
    }
  };

  return (
    <div className="stat-card">
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{title}</p>
      </div>
      <div className={`stat-icon ${getColorClass(color)}`}>
        <i className={`fa ${icon}`}></i>
      </div>
    </div>
  );
}

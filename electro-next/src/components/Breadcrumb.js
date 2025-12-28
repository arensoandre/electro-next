import Link from 'next/link';

export default function Breadcrumb({ title, tree = [] }) {
  return (
    <div id="breadcrumb" className="section">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h3 className="breadcrumb-header">{title}</h3>
            <ul className="breadcrumb-tree">
              <li><Link href="/">Início</Link></li>
              {tree.map((item, index) => (
                <li key={index} className={item.active ? "active" : ""}>
                  {item.url ? <Link href={item.url}>{item.label}</Link> : item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
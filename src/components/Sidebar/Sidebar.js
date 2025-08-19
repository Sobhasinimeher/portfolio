// import { Link } from 'react-router-dom';

// const Sidebar = () => (
//   <div className="w-64 bg-blue-800 text-white min-h-screen p-4">
//     <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
//     <nav className="flex flex-col space-y-2">
//       <Link to="/" className="hover:bg-blue-600 p-2 rounded">Customer Management</Link>
//       <Link to="/stats" className="hover:bg-blue-600 p-2 rounded">Customer Stats</Link>
//     </nav>
//   </div>
// );

// export default Sidebar;






import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => (
  <div className="sidebar">
    <h2>Dashboard</h2>
    <nav>
      <Link to="/">Customer Management</Link>
      <Link to="/stats">Customer Stats</Link>
    </nav>
  </div>
);

export default Sidebar;

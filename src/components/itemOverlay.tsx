import { Link, Outlet } from 'react-router'

export default function ItemOverlay() {
  return (
    <div>
      <div className="top-bar">
        <Link style={{ marginRight: '10px' }} to="/item">List</Link>
        <Link to="/item/new">New Item</Link>
      </div>
      <Outlet />
    </div>
  )
}
import { NavLink, Outlet } from 'react-router-dom';
import { useMainContext } from './context';

export default function Home() {
  const { user } = useMainContext();

  return (
    <div>
      <header>
        <h1>AssetFlow</h1>
        {user && <p>Signed in as: {user.username}</p>}
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink> |{' '}
          <NavLink to="/organization-setup">OrganizationSetup</NavLink> |{' '}
          <NavLink to="/assets">Assets</NavLink> |{' '}
          <NavLink to="/allocation-transfer">Allocation&amp;Transfer</NavLink> |{' '}
          <NavLink to="/resource-booking">ResourceBooking</NavLink> |{' '}
          <NavLink to="/maintenance">Maintenance</NavLink> |{' '}
          <NavLink to="/audit">Audit</NavLink> |{' '}
          <NavLink to="/reports">Reports</NavLink> |{' '}
          <NavLink to="/notifications">Notifications</NavLink>
        </nav>
      </header>
      <hr />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

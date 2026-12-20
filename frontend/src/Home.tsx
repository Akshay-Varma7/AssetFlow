import { Link, Outlet } from 'react-router-dom';
import { useMainContext } from './context';

export default function Home() {
  const { user } = useMainContext();

  return (
    <div>
      <header>
        <h1>AssetFlow</h1>
        {user && <p>Signed in as: {user.username}</p>}
        <nav>
          <Link to="/dashboard">Dashboard</Link> |{' '}
          <Link to="/organization-setup">OrganizationSetup</Link> |{' '}
          <Link to="/assets">Assets</Link> |{' '}
          <Link to="/allocation-transfer">Allocation&amp;Transfer</Link> |{' '}
          <Link to="/resource-booking">ResourceBooking</Link> |{' '}
          <Link to="/maintenance">Maintenance</Link> |{' '}
          <Link to="/audit">Audit</Link> |{' '}
          <Link to="/reports">Reports</Link> |{' '}
          <Link to="/notifications">Notifications</Link>
        </nav>
      </header>
      <hr />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

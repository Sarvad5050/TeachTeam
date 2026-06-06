import { useAuth } from '../auth/AuthContext';

export default function CandidateDashboard() {
  const { user, signOut } = useAuth();
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>Candidate dashboard</h1>
      <p>Signed in as {user?.name} ({user?.email}).</p>
      <p>Coming in a later session.</p>
      <button onClick={signOut}>Sign out</button>
    </div>
  );
}

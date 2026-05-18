import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const NotFoundPage: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-xl text-center bg-surface border border-app rounded-3xl p-10 shadow-xl shadow-violet-500/10">
      <h1 className="text-5xl font-semibold mb-4">404</h1>
      <p className="text-lg text-muted mb-6">The page you are looking for does not exist.</p>
      <Link to="/dashboard">
        <Button>Return to dashboard</Button>
      </Link>
    </div>
  </div>
);

export default NotFoundPage;

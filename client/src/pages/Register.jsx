import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Defaulting role to USER as per backend requirements
      await API.post('/auth/register', { email, password, role: 'USER' });
      alert('Registration successful! Redirecting to login...');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 -z-10 h-full w-full bg-slate-950">
        <div className="absolute bottom-auto left-0 right-auto top-0 h-[500px] w-[500px] translate-x-[20%] translate-y-[20%] rounded-full bg-[rgba(99,102,241,0.15)] opacity-50 blur-[80px]"></div>
      </div>

      <div className="w-full max-w-md space-y-8 rounded-3xl bg-slate-900/50 p-10 shadow-2xl border border-slate-800 backdrop-blur-xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white">
            Join <span className="text-indigo-500">Prime</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400">Create your developer account to get started.</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleRegister}>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
              <input
                type="email"
                placeholder="name@company.com"
                className="mt-1 block w-full rounded-xl border border-slate-700 bg-slate-800/50 p-4 text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Create Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 block w-full rounded-xl border border-slate-700 bg-slate-800/50 p-4 text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Already a member? <Link to="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">Sign In instead</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
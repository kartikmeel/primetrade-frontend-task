import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/auth/login', { email, password });
      
      // LOG THE DATA TO BE SURE
      console.log("Login Response:", response.data);

      // Save token and user info
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // THE FIX: Direct navigation immediately after saving
      if (response.data.token) {
        navigate('/dashboard');
      } else {
        alert("Login succeeded but no token received!");
      }
    } catch (err) {
      console.error("Login UI Error:", err);
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
      <div className="absolute top-0 -z-10 h-full w-full bg-slate-950">
        <div className="absolute bottom-auto left-0 right-auto top-0 h-[500px] w-[500px] translate-x-[20%] translate-y-[20%] rounded-full bg-[rgba(79,70,229,0.15)] opacity-50 blur-[80px]"></div>
      </div>

      <div className="w-full max-w-md space-y-8 rounded-3xl bg-slate-900/50 p-10 shadow-2xl border border-slate-800 backdrop-blur-xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white">
            Prime<span className="text-indigo-500">Trade</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400">Welcome back! Access your workspace.</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Email</label>
              <input
                type="email"
                placeholder="abcde@gmail.com"
                className="mt-1 block w-full rounded-xl border border-slate-700 bg-slate-800/50 p-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 block w-full rounded-xl border border-slate-700 bg-slate-800/50 p-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 p-4 font-bold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] uppercase tracking-widest text-xs"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-slate-400">
          New developer? <Link to="/register" className="font-semibold text-indigo-400 hover:text-indigo-300">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
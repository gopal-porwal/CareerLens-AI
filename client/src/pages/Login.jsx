import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Briefcase, AlertCircle, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Login endpoint not found on server (404). This feature is pending backend implementation.');
      } else {
        setError(err.response?.data?.message || 'Failed to connect to server. Please try again later.');
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-200/40 blur-3xl mix-blend-multiply"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/40 blur-3xl mix-blend-multiply"></div>

      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 relative z-10 w-full lg:w-1/2">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex items-center gap-2.5 mb-10">
            <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-2 rounded-xl shadow-lg shadow-primary-500/30">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl text-slate-900 tracking-tight">
              CareerLens<span className="text-primary-600">.ai</span>
            </span>
          </div>

          <h2 className="mt-8 text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back
          </h2>
          <p className="mt-3 text-sm text-slate-600 font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 hover:underline underline-offset-4 transition-all">
              Sign up for free
            </Link>
          </p>

          <div className="mt-10">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-3 shadow-sm animate-fade-in-up">
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-red-500" />
                  <span className="text-sm font-medium">{error}</span>
                </div>
              )}
              
              <div className="space-y-5">
                <Input
                  label="Email address"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />

                <Input
                  label="Password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded" />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 font-medium">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                    Forgot password?
                  </a>
                </div>
              </div>

              <Button type="submit" className="w-full py-3" isLoading={loading}>
                Sign in to your account <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
              </Button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Right side graphic for desktop */}
      <div className="hidden lg:block relative w-0 flex-1 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-slate-900 to-indigo-900"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center px-20">
          <div className="glass-dark p-10 rounded-3xl max-w-lg border-slate-700/50 shadow-2xl transform translate-x-10 translate-y-10 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-white mb-4">"CareerLens completely changed how I approach job hunting."</h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              The AI analysis caught several critical missing skills in my resume that I hadn't even considered for a Product Manager role. I took the recommended courses and landed interviews within weeks.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-lg">
                SJ
              </div>
              <div>
                <div className="text-white font-semibold">Sarah Jenkins</div>
                <div className="text-slate-400 text-sm">Senior Product Manager</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

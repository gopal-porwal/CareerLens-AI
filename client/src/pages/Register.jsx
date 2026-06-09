import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Briefcase, AlertCircle, ArrowRight } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Registration endpoint not found on server (404). This feature is pending backend implementation.');
      } else {
        setError(err.response?.data?.message || 'Failed to connect to server. Please try again later.');
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-200/40 blur-3xl mix-blend-multiply"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/40 blur-3xl mix-blend-multiply"></div>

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
            Create your account
          </h2>
          <p className="mt-3 text-sm text-slate-600 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 hover:underline underline-offset-4 transition-all">
              Sign in instead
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
                  label="Full Name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                />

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

              <div className="text-sm text-slate-500 mt-2">
                By signing up, you agree to our <a href="#" className="text-primary-600 hover:underline">Terms</a> and <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>.
              </div>

              <Button type="submit" className="w-full py-3 mt-4" isLoading={loading}>
                Create account <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
              </Button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Right side graphic for desktop */}
      <div className="hidden lg:block relative w-0 flex-1 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-indigo-950 to-primary-900"></div>
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center px-12">
          <div className="text-center">
            <div className="inline-flex p-4 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl mb-8 animate-pulse-slow">
              <Briefcase className="w-16 h-16 text-primary-400" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">Unlock your potential.</h2>
            <p className="text-xl text-slate-300 max-w-md mx-auto leading-relaxed">
              Join thousands of professionals who have optimized their resumes and accelerated their careers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

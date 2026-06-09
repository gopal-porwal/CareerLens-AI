import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Zap, Target, Star, ShieldCheck, BarChart3 } from 'lucide-react';
import Button from '../components/ui/Button';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen pt-16">
      <main className="flex-grow">
        
        {/* Hero Section with Mesh Gradient */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-24 pb-32 overflow-hidden flex flex-col items-center text-center bg-mesh">
          {/* Floating animated blobs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000"></div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary-100 text-primary-700 text-sm font-semibold mb-8 animate-fade-in-up">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> 
            <span>The #1 AI Resume Optimizer</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight max-w-5xl mx-auto leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Land your dream job with <br className="hidden md:block" />
            <span className="text-gradient">AI-Powered Precision</span>
          </h1>
          
          <p className="mt-8 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Stop guessing what recruiters want. Upload your resume and let our advanced AI reveal your skill gaps, score your profile, and recommend the exact courses you need.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center w-full max-w-md mx-auto sm:max-w-none animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/analyze">
              <Button className="px-8 py-4 text-lg w-full sm:w-auto flex items-center gap-2">
                Analyze My Resume <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="secondary" className="px-8 py-4 text-lg w-full sm:w-auto">
                Create Free Account
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">How it works</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Your competitive advantage.</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="card p-10 flex flex-col bg-gradient-to-br from-white to-slate-50 border-slate-200/60 group">
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  <Upload className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">1. Instant Upload</h3>
                <p className="text-slate-600 leading-relaxed flex-grow">
                  Securely upload your existing resume in PDF or DOCX format. Your data is encrypted and immediately processed.
                </p>
              </div>

              <div className="card p-10 flex flex-col bg-gradient-to-br from-white to-primary-50/30 border-slate-200/60 group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Zap className="w-48 h-48" />
                </div>
                <div className="bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shadow-inner">
                  <Zap className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 relative z-10">2. Deep AI Scan</h3>
                <p className="text-slate-600 leading-relaxed relative z-10 flex-grow">
                  Our NLP engine extracts your exact skills, analyzes sentence structures, and benchmarks against industry standards.
                </p>
              </div>

              <div className="card p-10 flex flex-col bg-gradient-to-br from-white to-purple-50/50 border-slate-200/60 group">
                <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">3. Actionable Insights</h3>
                <p className="text-slate-600 leading-relaxed flex-grow">
                  Get a definitive score, pinpointed skill gaps for your target role, and hyper-personalized course recommendations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mini stats/trust section */}
        <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-400 via-transparent to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
              <div className="p-4">
                <ShieldCheck className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Bank-Grade Security</h4>
                <p className="text-slate-400 text-sm">Your data is never shared or sold.</p>
              </div>
              <div className="p-4">
                <BarChart3 className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">98% Accuracy</h4>
                <p className="text-slate-400 text-sm">Industry leading extraction engine.</p>
              </div>
              <div className="p-4">
                <Star className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Trusted by Professionals</h4>
                <p className="text-slate-400 text-sm">Used by job seekers worldwide.</p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Home;

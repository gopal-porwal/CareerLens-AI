import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { User, Mail, AlertCircle, Calendar, Settings, FileText } from 'lucide-react';
import Button from '../components/ui/Button';

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        setProfileData(data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError('Profile endpoint not found on server (404). This feature is pending backend implementation.');
        } else {
          setError(err.response?.data?.message || 'Failed to load profile.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-8 animate-fade-in-up">Account Settings</h1>

        {error && (
          <div className="mb-8 bg-amber-50 border border-amber-200 text-amber-800 px-5 py-4 rounded-xl flex items-start gap-3 shadow-sm animate-fade-in-up">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-amber-500" />
            <div className="text-sm">
              <p className="font-bold mb-1">Developer Notice</p>
              <p className="font-medium">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="card p-6 border-primary-100">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-primary-500/30">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full"></div>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{user?.name || 'Guest User'}</h2>
                <p className="text-sm font-medium text-slate-500 mb-6">{user?.email || 'email@example.com'}</p>
                <Button variant="secondary" className="w-full text-sm">Edit Profile</Button>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="flex flex-col">
                <button className="flex items-center gap-3 px-6 py-4 text-sm font-bold text-primary-700 bg-primary-50 border-l-4 border-primary-600 transition-colors">
                  <User className="w-4 h-4" /> Personal Info
                </button>
                <button className="flex items-center gap-3 px-6 py-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors border-l-4 border-transparent">
                  <FileText className="w-4 h-4" /> My Resumes
                </button>
                <button className="flex items-center gap-3 px-6 py-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors border-l-4 border-transparent">
                  <Settings className="w-4 h-4" /> Preferences
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            
            <div className="card p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Personal Information</h3>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-500 mb-1">Full Name</label>
                    <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">{user?.name || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-500 mb-1">Email Address</label>
                    <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">{user?.email || 'Not provided'}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-500 mb-1">Member Since</label>
                  <p className="text-slate-900 font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" /> {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Recent Analysis History</h3>
                <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full uppercase tracking-wider">Coming Soon</span>
              </div>
              
              <div className="text-center py-12 px-4 bg-slate-50 rounded-xl border-2 border-slate-200 border-dashed">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h4 className="text-slate-900 font-bold mb-1">No history found</h4>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">Database integration for storing past analyses is currently in development.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;

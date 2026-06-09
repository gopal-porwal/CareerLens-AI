import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeService } from '../services/resumeService';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { UploadCloud, File as FileIcon, X, AlertCircle, Sparkles } from 'lucide-react';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a resume first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await resumeService.uploadResume(file, role);
      navigate('/results', { state: { result } });
    } catch (err) {
      setError(err.response?.data?.message || 'Error analyzing resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col pt-24 pb-12 px-4 bg-slate-50 relative">
      {/* Background decor */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl mix-blend-multiply opacity-50 pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto w-full relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-bold mb-4 uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> AI Analysis
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Upload your resume</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">Get instant, actionable feedback to bypass ATS filters and impress recruiters.</p>
        </div>

        <div className="card p-8 sm:p-10 bg-white/80 backdrop-blur-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {error && (
            <div className="mb-8 bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl flex items-start gap-3 shadow-sm">
              <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-red-500" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <div className="mb-8">
            <Input 
              label="Target Role (Optional)"
              placeholder="e.g. Senior Frontend Engineer"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="text-lg"
            />
            <p className="text-xs text-slate-500 mt-[-12px] ml-1">Providing a role makes the skill gap analysis much more accurate.</p>
          </div>

          <div className="mb-10">
            <label className="block mb-3 text-sm font-semibold text-slate-700 tracking-wide">Resume Document</label>
            
            {!file ? (
              <div 
                className={`relative group border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 cursor-pointer overflow-hidden ${
                  isDragging ? 'border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-primary-400 bg-slate-50 hover:bg-primary-50/50'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept=".pdf,.doc,.docx"
                />
                
                <div className={`mx-auto w-20 h-20 mb-6 rounded-full flex items-center justify-center transition-all duration-300 ${isDragging ? 'bg-primary-100 scale-110' : 'bg-white shadow-sm group-hover:shadow-md group-hover:scale-105'}`}>
                  <UploadCloud className={`h-10 w-10 ${isDragging ? 'text-primary-600' : 'text-primary-500'}`} />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Drag & drop your file here
                </h3>
                <p className="text-sm text-slate-500 font-medium mb-4">
                  or click to browse your computer
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  <span>PDF</span> <span className="w-1 h-1 rounded-full bg-slate-300"></span> <span>DOCX</span> <span className="w-1 h-1 rounded-full bg-slate-300"></span> <span>Max 5MB</span>
                </div>
              </div>
            ) : (
              <div className="border border-primary-200 rounded-2xl p-6 flex items-center justify-between bg-primary-50/30 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>
                <div className="flex items-center gap-4 overflow-hidden z-10">
                  <div className="bg-white p-3 rounded-xl shadow-sm border border-primary-100 text-primary-600">
                    <FileIcon className="h-8 w-8" />
                  </div>
                  <div className="truncate">
                    <p className="text-base font-bold text-slate-900 truncate">{file.name}</p>
                    <p className="text-sm text-slate-500 font-medium">{(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze</p>
                  </div>
                </div>
                <button 
                  onClick={handleRemoveFile}
                  className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-white rounded-full transition-all shadow-sm z-10"
                  title="Remove file"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <Button 
              onClick={handleAnalyze} 
              isLoading={loading}
              className="w-full sm:w-auto px-10 py-3.5 text-lg"
              disabled={!file}
            >
              {loading ? 'Analyzing with AI...' : 'Analyze Resume'}
              {!loading && <Sparkles className="w-5 h-5 ml-2" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;

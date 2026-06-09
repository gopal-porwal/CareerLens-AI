import React, { useEffect } from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, XCircle, BookOpen, ArrowLeft, Download, Award, Target, FileText } from 'lucide-react';
import Button from '../components/ui/Button';

const AnalysisResult = () => {
  const location = useLocation();
  const { result } = location.state || {};

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!result) {
    return <Navigate to="/analyze" replace />;
  }

  const { score, skills, skillGap, courses, textPreview } = result;

  // Premium Score Color Logic
  const getScoreData = (s) => {
    if (s >= 80) return { color: 'text-emerald-500', stroke: '#10b981', glow: 'shadow-[0_0_40px_rgba(16,185,129,0.3)]', label: 'Excellent' };
    if (s >= 50) return { color: 'text-amber-500', stroke: '#f59e0b', glow: 'shadow-[0_0_40px_rgba(245,158,11,0.3)]', label: 'Good' };
    return { color: 'text-rose-500', stroke: '#f43f5e', glow: 'shadow-[0_0_40px_rgba(244,63,94,0.3)]', label: 'Needs Work' };
  };

  const scoreData = getScoreData(score || 0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary-50/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-8">
          <Link to="/analyze" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors group">
            <ArrowLeft className="h-4 w-4 mr-1.5 group-hover:-translate-x-1 transition-transform" /> Back to Upload
          </Link>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 animate-fade-in-up">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold mb-4 uppercase tracking-wider shadow-sm">
              <Award className="h-3.5 w-3.5 text-primary-600" /> Analysis Complete
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Your Resume Report</h1>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Button variant="secondary" className="flex items-center gap-2 flex-1 md:flex-none justify-center">
              <Download className="h-4 w-4" /> Download PDF
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Score & Skills */}
          <div className="lg:col-span-1 space-y-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            
            {/* Main Score Card */}
            <div className="card p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-400 to-indigo-500"></div>
              
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">ATS Score</h2>
              
              <div className={`relative inline-flex items-center justify-center rounded-full bg-white ${scoreData.glow} transition-shadow duration-700`}>
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle cx="96" cy="96" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                  <circle 
                    cx="96" cy="96" r={radius} 
                    stroke={scoreData.stroke} strokeWidth="12" fill="transparent" 
                    strokeDasharray={circumference} 
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round" 
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className={`text-5xl font-black tracking-tighter ${scoreData.color}`}>{score || 0}</span>
                  <span className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">{scoreData.label}</span>
                </div>
              </div>
            </div>

            {/* Extracted Skills */}
            <div className="card p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  </div>
                  Detected Skills
                </h2>
                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{skills?.length || 0}</span>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {skills && skills.length > 0 ? (
                  skills.map((skill, index) => (
                    <span key={index} className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-colors cursor-default border border-slate-200/50">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-slate-500 text-sm italic">No skills detected. Try adding more keywords.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Gaps & Courses */}
          <div className="lg:col-span-2 space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Missing Skills Alert */}
            {skillGap && skillGap.missingSkills && skillGap.missingSkills.length > 0 && (
              <div className="card p-8 border-rose-200 bg-gradient-to-br from-rose-50/50 to-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                
                <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                  <div className="p-2 bg-rose-100 rounded-lg">
                    <Target className="h-5 w-5 text-rose-600" />
                  </div>
                  Skill Gaps Identified
                </h2>
                <p className="text-slate-600 mb-6 font-medium">
                  Based on current industry standards, adding these skills could significantly boost your profile:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {skillGap.missingSkills.map((skill, index) => (
                    <span key={index} className="px-4 py-1.5 bg-white text-rose-700 border border-rose-200 shadow-sm rounded-lg text-sm font-bold flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5" /> {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Course Recommendations */}
            <div className="card p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <BookOpen className="h-5 w-5 text-indigo-600" />
                  </div>
                  Recommended Courses
                </h2>
              </div>
              
              {courses && courses.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-5">
                  {courses.map((course, index) => (
                    <a href={course.link || "#"} key={index} target="_blank" rel="noopener noreferrer" className="group border border-slate-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 transition-all bg-white block">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md tracking-wide uppercase">
                          {course.platform || "Online"}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-indigo-700 transition-colors">{course.title}</h3>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  <p className="text-slate-500 font-medium">No specific courses recommended at this time.</p>
                </div>
              )}
            </div>

            {/* Text Preview */}
            <div className="card p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2.5">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <FileText className="h-5 w-5 text-slate-600" />
                </div>
                Parsed Content
              </h2>
              <div className="bg-slate-900 rounded-xl p-6 h-48 overflow-y-auto custom-scrollbar">
                <p className="text-sm text-slate-300 font-mono leading-relaxed whitespace-pre-wrap">
                  {textPreview || "No text could be extracted."}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;

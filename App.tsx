import React, { useState } from 'react';
import { ShieldCheck, TrendingUp, BookOpen, AlertTriangle } from 'lucide-react';
import InputForm from './components/InputForm';
import AnalysisResult from './components/AnalysisResult';
import { analyzeCreditReport } from './services/geminiService';
import { CreditFormData, AppStatus } from './types';

function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleAnalysis = async (data: CreditFormData) => {
    setStatus(AppStatus.ANALYZING);
    setError('');
    setResult('');

    try {
      const markdownResponse = await analyzeCreditReport(data.textInput, data.files);
      setResult(markdownResponse);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred.');
      setStatus(AppStatus.ERROR);
    }
  };

  const reset = () => {
    setStatus(AppStatus.IDLE);
    setResult('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">CreditStrategist<span className="text-blue-600">.CA</span></h1>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><BookOpen size={16} /> PIPEDA Compliant</span>
            <span className="flex items-center gap-1.5"><TrendingUp size={16} /> Score Focused</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 mt-8 sm:mt-12">
        
        {status === AppStatus.IDLE && (
          <div className="text-center mb-10 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Master Your Canadian Credit Report
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Identify errors, generate compliant dispute letters, and build a strategy to improve your score. Expert analysis based on Canadian consumer laws.
            </p>
          </div>
        )}

        <div className="space-y-8">
          {/* Input Section - Hide when success to focus on result, or show minimized? Let's hide for focus. */}
          {status !== AppStatus.SUCCESS && (
            <InputForm onSubmit={handleAnalysis} isLoading={status === AppStatus.ANALYZING} />
          )}

          {/* Error Message */}
          {status === AppStatus.ERROR && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-red-800">Analysis Failed</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
                <button onClick={reset} className="text-sm font-medium text-red-800 underline mt-2">Try Again</button>
              </div>
            </div>
          )}

          {/* Results Section */}
          {status === AppStatus.SUCCESS && result && (
            <div className="space-y-6">
                <AnalysisResult markdown={result} />
                <div className="flex justify-center pt-8">
                    <button 
                        onClick={reset}
                        className="px-6 py-2 bg-white border border-slate-300 shadow-sm rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                    >
                        Analyze Another Report
                    </button>
                </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-xs text-slate-400">
                This application uses Artificial Intelligence to analyze credit data. Results are for educational purposes only and do not constitute legal or financial advice.
                <br />
                Always verify disputes with Equifax Canada or TransUnion Canada directly.
            </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

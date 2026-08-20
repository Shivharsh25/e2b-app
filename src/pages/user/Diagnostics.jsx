import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { BrainCircuit, PenTool, CheckCircle2, ChevronRight, Check } from 'lucide-react';
import { demoCases } from '../../data/mockData';
import { cn } from '../../utils/cn';

export function Diagnostics() {
  const { id } = useParams();
  const deviceCase = demoCases.find(c => c.id === id) || demoCases[0];
  
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('Looking at your device...');

  useEffect(() => {
    // Simulate AI loading sequence
    const texts = [
      'Looking at your device...',
      'Identifying the model...',
      'Checking possible causes...',
      'Finding the most useful next test...'
    ];
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < texts.length) {
        setLoadingText(texts[i]);
      } else {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
          <BrainCircuit className="absolute inset-0 m-auto w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 animate-pulse">{loadingText}</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{deviceCase.device.brand} {deviceCase.device.model}</h1>
          <p className="text-slate-500 font-medium mt-1">Case: {deviceCase.id}</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium text-sm border border-blue-100 inline-flex items-center gap-2">
          <BrainCircuit className="w-4 h-4" /> AI Assessment Complete
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* AI Assessment */}
          <Card className="border-0 shadow-lg shadow-slate-200/50">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <BrainCircuit className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">What E2B thinks so far</h2>
                  <p className="text-sm text-slate-500">Preliminary AI assessment — not a confirmed diagnosis.</p>
                </div>
              </div>

              <div className="space-y-6">
                {deviceCase.aiAssessment.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700">{item.cause}</span>
                      <span className="text-slate-900">{item.probability}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full transition-all duration-1000", item.color)} 
                        style={{ width: `${item.probability}%`, transitionDelay: `${idx * 200}ms` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3">
                <div className="text-amber-500 mt-0.5">⚠️</div>
                <p className="text-sm text-amber-800 font-medium">
                  These are probabilities based on available evidence. A technician must physically verify the fault.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Next Best Test */}
          <Card className="border-2 border-emerald-500 shadow-xl shadow-emerald-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Recommended Next Test</h2>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{deviceCase.nextBestTest.name}</h3>
                    <p className="text-sm text-slate-600 mt-1">{deviceCase.nextBestTest.explanation}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <Button className="flex-1 gap-2" variant="outline">
                  <Check className="w-4 h-4 text-emerald-600" /> Mark Test as Passed
                </Button>
                <Button className="flex-1 gap-2 bg-slate-900 text-white hover:bg-slate-800">
                  Mark Test as Failed
                </Button>
              </div>
              <div className="mt-4 text-center">
                <Link to="/technician" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  Assign to Technician
                </Link>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Timeline */}
        <div className="space-y-6">
          <Card className="sticky top-24 border-0 shadow-lg shadow-slate-200/50">
            <CardContent className="p-6">
              <h3 className="font-bold text-slate-900 mb-6">Diagnostic Timeline</h3>
              
              <div className="relative pl-6 border-l-2 border-emerald-500 space-y-8">
                
                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-emerald-500 rounded-full ring-4 ring-white" />
                  <p className="font-semibold text-slate-900 text-sm">Device Uploaded</p>
                  <p className="text-xs text-slate-500 mt-1">Images received</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-emerald-500 rounded-full ring-4 ring-white" />
                  <p className="font-semibold text-slate-900 text-sm">AI Identified Device</p>
                  <p className="text-xs text-slate-500 mt-1">Dell Latitude 5490</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-emerald-500 rounded-full ring-4 ring-white" />
                  <p className="font-semibold text-slate-900 text-sm">Symptoms Collected</p>
                  <p className="text-xs text-slate-500 mt-1">Doesn't turn on</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-emerald-500 rounded-full ring-4 ring-white" />
                  <p className="font-semibold text-emerald-600 text-sm">AI Assessment</p>
                  <p className="text-xs text-slate-500 mt-1">Current stage</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-slate-200 rounded-full ring-4 ring-white" />
                  <p className="font-medium text-slate-400 text-sm">Technician Result</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[35px] w-4 h-4 bg-slate-200 rounded-full ring-4 ring-white" />
                  <p className="font-medium text-slate-400 text-sm">Repair Decision</p>
                </div>

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

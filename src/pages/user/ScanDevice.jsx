import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, UploadCloud, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../utils/cn';

export function ScanDevice() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/diagnosis/E2B-DEV-837291'); // Redirect to demo case
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Scan New Device</h1>
        <p className="text-slate-600 mt-1">Let's see what's wrong with your device.</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm transition-colors ${
              step >= s ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div className={`flex-1 h-1 rounded-full transition-colors ${
                step > s ? 'bg-emerald-500' : 'bg-slate-200'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardContent className="p-8">
          {step === 1 && <Step1 />}
          {step === 2 && <Step2 />}
          {step === 3 && <Step3 />}
        </CardContent>
      </Card>

      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          onClick={handleBack} 
          disabled={step === 1}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button 
          onClick={handleNext}
          className="gap-2"
        >
          {step === 3 ? 'Analyze Device' : 'Next Step'} <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function Step1() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-slate-900">Upload Photos</h2>
        <p className="text-slate-500 mt-1">Take clear photos of your device from different angles.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <UploadArea label="Front Photo" />
        <UploadArea label="Back Photo" />
        <UploadArea label="Charging Port" />
        <UploadArea label="Model Sticker" />
      </div>
    </div>
  );
}

function UploadArea({ label }) {
  return (
    <div className="border-2 border-dashed border-slate-200 hover:border-emerald-500 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group bg-slate-50">
      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-emerald-50 transition-colors mb-3">
        <Camera className="w-6 h-6 text-slate-400 group-hover:text-emerald-500" />
      </div>
      <p className="font-medium text-slate-700">{label}</p>
      <p className="text-xs text-slate-500 mt-1">Tap to take photo</p>
    </div>
  );
}

function Step2() {
  const options = [
    "Doesn't turn on",
    "Suddenly stopped working",
    "Screen problem",
    "Battery problem",
    "Charging problem",
    "Overheating",
    "Strange noise",
    "Something else"
  ];
  const [selected, setSelected] = useState("Doesn't turn on");

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-slate-900">What seems to be wrong?</h2>
        <p className="text-slate-500 mt-1">Select the option that best describes the issue.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={cn(
              "p-4 rounded-xl border-2 text-left font-medium transition-all",
              selected === opt 
                ? "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm" 
                : "border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function Step3() {
  const questions = [
    "Does the charging light turn on when plugged in?",
    "Do you hear the fan spinning?",
    "Did it stop suddenly while using it?",
    "Was it connected to the charger when it stopped?"
  ];

  const [answers, setAnswers] = useState({});

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-slate-900">Let's check what could be causing it</h2>
        <p className="text-slate-500 mt-1">Answer a few simple questions to help E2B understand the problem.</p>
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => (
          <div key={idx} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <p className="font-medium text-slate-900 mb-4">{q}</p>
            <div className="flex gap-4">
              <button
                onClick={() => setAnswers({...answers, [idx]: 'yes'})}
                className={cn(
                  "flex-1 py-3 rounded-lg border-2 font-medium transition-colors",
                  answers[idx] === 'yes' ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                Yes
              </button>
              <button
                onClick={() => setAnswers({...answers, [idx]: 'no'})}
                className={cn(
                  "flex-1 py-3 rounded-lg border-2 font-medium transition-colors",
                  answers[idx] === 'no' ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

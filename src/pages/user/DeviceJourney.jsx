import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { ArrowLeft, ArrowDown, PackageOpen, Recycle, MonitorSmartphone, BrainCircuit, Wrench, RefreshCw, Cpu, HardDrive, Monitor, Battery } from 'lucide-react';
import { demoCases } from '../../data/mockData';

export function DeviceJourney() {
  const { id } = useParams();
  const deviceCase = demoCases.find(c => c.id === id) || demoCases[0];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Link to="/devices" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to My Devices
      </Link>
      
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900">Device Journey</h1>
        <p className="text-slate-600 mt-2 text-lg">{deviceCase.device.brand} {deviceCase.device.model} ({deviceCase.id})</p>
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Main Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 z-0" />

        <div className="space-y-8 relative z-10">
          <JourneyStep 
            icon={MonitorSmartphone} 
            title="Uploaded" 
            desc="Device scanned and logged." 
            color="bg-slate-900" 
            textColor="text-white"
          />
          <JourneyStep 
            icon={BrainCircuit} 
            title="AI Diagnosed" 
            desc="Possible faults identified." 
            color="bg-emerald-500" 
            textColor="text-white"
          />
          <JourneyStep 
            icon={Wrench} 
            title="Technician Tested" 
            desc="Results confirmed." 
            color="bg-blue-500" 
            textColor="text-white"
          />
          <JourneyStep 
            icon={RefreshCw} 
            title="Repair Evaluated" 
            desc="Repair cost exceeded 40% of value." 
            color="bg-amber-500" 
            textColor="text-white"
          />
          <JourneyStep 
            icon={PackageOpen} 
            title="Components Recovered" 
            desc="4 items extracted and verified." 
            color="bg-purple-500" 
            textColor="text-white"
            isLarge
          />
        </div>
      </div>

      {/* Recovered Outcomes */}
      <div className="mt-16 max-w-3xl mx-auto">
        <h3 className="text-center text-xl font-bold text-slate-900 mb-8">What Happened Next?</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <OutcomeCard icon={Cpu} name="8GB DDR4 RAM" status="Reused" color="border-emerald-200 bg-emerald-50 text-emerald-700" />
          <OutcomeCard icon={HardDrive} name="256GB SSD" status="Sold" color="border-blue-200 bg-blue-50 text-blue-700" />
          <OutcomeCard icon={Monitor} name="Display Panel" status="Reused" color="border-emerald-200 bg-emerald-50 text-emerald-700" />
          <OutcomeCard icon={Battery} name="Damaged Battery" status="Recycling" color="border-slate-200 bg-slate-50 text-slate-700" />
        </div>
      </div>
    </div>
  );
}

function JourneyStep({ icon: Icon, title, desc, color, textColor, isLarge = false }) {
  return (
    <div className="flex items-center justify-center">
      <Card className="w-[calc(50%-2rem)] mr-8 text-right border-0 shadow-none bg-transparent">
        <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
        <p className="text-sm text-slate-500">{desc}</p>
      </Card>
      
      <div className={`relative z-10 flex items-center justify-center rounded-full ring-4 ring-white shadow-sm transition-transform hover:scale-110 ${color} ${textColor} ${isLarge ? 'w-16 h-16' : 'w-12 h-12'}`}>
        <Icon className={isLarge ? 'w-8 h-8' : 'w-5 h-5'} />
      </div>

      <div className="w-[calc(50%-2rem)] ml-8 border-0 shadow-none bg-transparent" />
    </div>
  );
}

function OutcomeCard({ icon: Icon, name, status, color }) {
  return (
    <div className={`border-2 p-4 rounded-xl flex items-center justify-between ${color}`}>
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5" />
        <span className="font-semibold">{name}</span>
      </div>
      <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs">
        {status === 'Recycling' ? <Recycle className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
        {status}
      </div>
    </div>
  );
}

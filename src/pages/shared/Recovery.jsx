import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PackageOpen, QrCode, HardDrive, Cpu, Monitor, Keyboard, Battery, ChevronRight, Activity } from 'lucide-react';
import { demoCases } from '../../data/mockData';
import { cn } from '../../utils/cn';

export function Recovery() {
  const { id } = useParams();
  const deviceCase = demoCases.find(c => c.id === id) || demoCases[0];

  const totalValue = deviceCase.components.reduce((acc, curr) => acc + curr.value, 0);

  const getIcon = (name) => {
    if (name.includes('RAM')) return <Cpu className="w-5 h-5 text-purple-600" />;
    if (name.includes('SSD')) return <HardDrive className="w-5 h-5 text-blue-600" />;
    if (name.includes('Display')) return <Monitor className="w-5 h-5 text-indigo-600" />;
    if (name.includes('Keyboard')) return <Keyboard className="w-5 h-5 text-slate-600" />;
    if (name.includes('Battery')) return <Battery className="w-5 h-5 text-red-600" />;
    return <PackageOpen className="w-5 h-5 text-emerald-600" />;
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Component Recovery</h1>
          <p className="text-slate-600 mt-1">Identified recoverable items from Case {deviceCase.id}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 font-medium">Potential Recoverable Value</p>
          <p className="text-3xl font-bold text-emerald-600">₹{totalValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="space-y-4">
        {deviceCase.components.map(comp => (
          <Link key={comp.id} to={`/component/${comp.id}`} className="block group">
            <Card className="hover:shadow-md transition-all border-slate-200">
              <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 flex-shrink-0">
                    {getIcon(comp.name)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {comp.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      ID: <span className="font-mono bg-slate-100 px-1 rounded">{comp.id}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-row items-center sm:w-1/2 justify-between w-full">
                  <div className="flex items-center gap-2 w-32">
                    <Activity className={cn("w-4 h-4", comp.health > 50 ? "text-emerald-500" : "text-critical")} />
                    <span className="text-sm font-medium">{comp.health}% Health</span>
                  </div>
                  
                  <div className="text-right w-24">
                    {comp.value > 0 ? (
                      <span className="font-bold text-slate-900">₹{comp.value.toLocaleString()}</span>
                    ) : (
                      <span className="text-xs font-medium text-critical bg-red-50 px-2 py-1 rounded">Recycle</span>
                    )}
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="mt-8 flex justify-end">
        <Button className="gap-2">
          <QrCode className="w-5 h-5" /> Generate Passports & List
        </Button>
      </div>
    </div>
  );
}

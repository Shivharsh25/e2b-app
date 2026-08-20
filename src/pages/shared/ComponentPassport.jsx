import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { QrCode, ShieldCheck, CheckCircle2, Factory, Server, Tag, PackageOpen, ArrowLeft } from 'lucide-react';
import { demoCases } from '../../data/mockData';

export function ComponentPassport() {
  const { id } = useParams();
  
  // Find the component from our demo cases or use the first one
  const component = demoCases[0].components.find(c => c.id === id) || demoCases[0].components[0];
  const originDevice = demoCases[0].device;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Link to="/recovery/E2B-DEV-837291" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Recovery List
      </Link>
      
      <div className="bg-slate-900 text-white p-8 rounded-t-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-bold uppercase tracking-wider">Verified Component Passport</span>
            </div>
            <h1 className="text-3xl font-bold">{component.name}</h1>
            <p className="text-slate-400 mt-2 font-mono text-sm">ID: {component.id}</p>
          </div>
          <div className="bg-white p-3 rounded-xl">
            <QrCode className="w-24 h-24 text-slate-900" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <Card className="md:col-span-2 border-0 shadow-sm">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Component Details</h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-500 mb-1">Origin Device</p>
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <Factory className="w-4 h-4 text-slate-400" />
                  {originDevice.brand} {originDevice.model}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-slate-500 mb-1">Estimated Value</p>
                <div className="flex items-center gap-2 font-bold text-emerald-600 text-lg">
                  ₹{component.value.toLocaleString()}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-slate-500 mb-1">Health Score</p>
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden w-32">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${component.health}%` }} />
                  </div>
                  <span>{component.health}%</span>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-slate-500 mb-1">Test Status</p>
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  {component.condition}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4">Compatibility</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">Dell Latitude Series</span>
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">DDR4 SODIMM Support</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-bold text-slate-900 mb-6">Lifecycle History</h3>
            
            <div className="relative pl-6 border-l-2 border-emerald-500 space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] w-3 h-3 bg-emerald-500 rounded-full ring-4 ring-white" />
                <p className="font-semibold text-slate-900 text-sm">Recovered</p>
                <p className="text-xs text-slate-500">From {originDevice.model}</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] w-3 h-3 bg-emerald-500 rounded-full ring-4 ring-white" />
                <p className="font-semibold text-slate-900 text-sm">Tested & Verified</p>
                <p className="text-xs text-slate-500">100% functionality confirmed</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] w-3 h-3 bg-amber-500 rounded-full ring-4 ring-white" />
                <p className="font-semibold text-amber-600 text-sm">Listed on Marketplace</p>
                <p className="text-xs text-slate-500">Currently awaiting buyer</p>
              </div>
              <div className="relative opacity-50">
                <div className="absolute -left-[31px] w-3 h-3 bg-slate-300 rounded-full ring-4 ring-white" />
                <p className="font-medium text-slate-500 text-sm">Sold</p>
              </div>
              <div className="relative opacity-50">
                <div className="absolute -left-[31px] w-3 h-3 bg-slate-300 rounded-full ring-4 ring-white" />
                <p className="font-medium text-slate-500 text-sm">Reused</p>
              </div>
            </div>

            <div className="mt-8">
              <Button fullWidth className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                <Tag className="w-4 h-4" /> View Listing
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

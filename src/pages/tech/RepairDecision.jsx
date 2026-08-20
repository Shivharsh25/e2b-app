import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Wrench, PackageOpen, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { demoCases } from '../../data/mockData';

export function RepairDecision() {
  const { id } = useParams();
  const deviceCase = demoCases.find(c => c.id === id) || demoCases[0];

  const repairRecommended = deviceCase.repair.cost < deviceCase.repair.refurbishedValue * 0.4;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Fault Confirmed</h1>
        <p className="text-slate-600 mt-2 text-lg">Damaged charging IC detected. E2B has prepared the repair economics.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* REPAIR PATH */}
        <Card className={`relative overflow-hidden transition-all ${repairRecommended ? 'border-2 border-emerald-500 shadow-xl shadow-emerald-500/10' : 'border-slate-200'}`}>
          {repairRecommended && (
            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider z-10">
              Recommended
            </div>
          )}
          <CardContent className="p-8">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Wrench className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Repair Device</h2>
            <p className="text-slate-600 text-sm mb-6 h-10">
              Restore the device to full working condition and return it to service.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Estimated Repair Cost</span>
                <span className="text-lg font-bold text-slate-900">₹{deviceCase.repair.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Refurbished Market Value</span>
                <span className="text-lg font-bold text-emerald-600">₹{deviceCase.repair.refurbishedValue.toLocaleString()}</span>
              </div>
            </div>

            <Button fullWidth size="lg" className="gap-2" variant={repairRecommended ? 'primary' : 'outline'}>
              Proceed with Repair <ArrowRight className="w-5 h-5" />
            </Button>
          </CardContent>
        </Card>

        {/* RECOVERY PATH */}
        <Card className={`relative overflow-hidden transition-all ${!repairRecommended ? 'border-2 border-emerald-500 shadow-xl shadow-emerald-500/10' : 'border-slate-200'}`}>
          {!repairRecommended && (
            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider z-10">
              Recommended
            </div>
          )}
          <CardContent className="p-8">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <PackageOpen className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Component Recovery</h2>
            <p className="text-slate-600 text-sm mb-6 h-10">
              Dismantle the device to recover and verify valuable components for reuse.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Recoverable Components</span>
                <span className="text-lg font-bold text-slate-900">4 items</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Potential Recovery Value</span>
                <span className="text-lg font-bold text-purple-600">₹5,300</span>
              </div>
            </div>

            <Link to={`/recovery/${deviceCase.id}`}>
              <Button fullWidth size="lg" className="gap-2 bg-slate-900 text-white hover:bg-slate-800" variant={!repairRecommended ? 'primary' : 'outline'}>
                Start Recovery <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
        <AlertTriangle className="w-4 h-4" />
        <p>This is an AI recommendation based on current market data and diagnostics.</p>
      </div>
    </div>
  );
}

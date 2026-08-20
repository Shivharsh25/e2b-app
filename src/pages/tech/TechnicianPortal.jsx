import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Activity, Clock, Wrench, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { demoCases } from '../../data/mockData';
import { cn } from '../../utils/cn';

export function TechnicianPortal() {
  const activeCases = demoCases.filter(c => c.status !== 'Completed');

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Technician Workspace</h1>
        <p className="text-slate-600 mt-1">Manage diagnostics, testing, and repairs.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Activity} title="Assigned Cases" value="4" color="text-blue-600" bg="bg-blue-100" />
        <StatCard icon={Clock} title="Pending Tests" value="12" color="text-amber-600" bg="bg-amber-100" />
        <StatCard icon={AlertCircle} title="High Priority" value="2" color="text-critical" bg="bg-red-100" />
        <StatCard icon={CheckCircle2} title="Completed" value="28" color="text-emerald-600" bg="bg-emerald-100" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Cases Needing Testing</h2>
          
          {activeCases.map(deviceCase => (
            <Card key={deviceCase.id} className="border-0 shadow-md shadow-slate-200/50 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={deviceCase.device.image} alt={deviceCase.device.model} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{deviceCase.device.brand} {deviceCase.device.model}</h3>
                      <p className="text-sm text-slate-500 font-medium">Case: {deviceCase.id}</p>
                    </div>
                  </div>
                  <div className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Test Required
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                  <p className="text-sm font-semibold text-slate-700 mb-2">User Symptoms:</p>
                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                    {deviceCase.symptoms.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-semibold text-slate-700 mb-3">AI Predictions</p>
                    <div className="space-y-3">
                      {deviceCase.aiAssessment.slice(0, 3).map((item, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-xs font-medium mb-1">
                            <span className="text-slate-600">{item.cause}</span>
                            <span className="text-slate-900">{item.probability}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.probability}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Recommended Next Test</p>
                      <p className="text-sm text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg font-medium border border-emerald-100">
                        {deviceCase.nextBestTest.name}
                      </p>
                    </div>
                    
                    <div className="mt-4 flex gap-2">
                      <Link to={`/repair-decision/${deviceCase.id}`} className="flex-1">
                        <Button fullWidth size="sm">Enter Results</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div>
          <Card className="sticky top-24 border-slate-200">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Repaired Dell XPS 15</p>
                    <p className="text-xs text-slate-500">Replaced charging IC • 2h ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-0.5 w-2 h-2 rounded-full bg-purple-500 ring-4 ring-purple-50"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Marked Lenovo T480 for Recovery</p>
                    <p className="text-xs text-slate-500">Motherboard failure verified • 4h ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, title, value, color, bg }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h4 className="text-2xl font-bold text-slate-900">{value}</h4>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

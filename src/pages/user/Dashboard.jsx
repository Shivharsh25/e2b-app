import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Plus, Activity, Wrench, PackageOpen, Banknote } from 'lucide-react';
import { demoUser, demoCases } from '../../data/mockData';

export function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good morning, {demoUser.name.split(' ')[0]}</h1>
          <p className="text-slate-600 mt-1">Let's see what we can save today.</p>
        </div>
        <Link to="/scan-device">
          <Button className="gap-2 shadow-md">
            <Plus className="w-5 h-5" />
            Scan New Device
          </Button>
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Activity} title="Active Cases" value={demoUser.stats.activeCases} color="text-blue-600" bg="bg-blue-100" />
        <StatCard icon={Wrench} title="Devices Repaired" value={demoUser.stats.devicesRepaired} color="text-emerald-600" bg="bg-emerald-100" />
        <StatCard icon={PackageOpen} title="Components Recovered" value={demoUser.stats.componentsRecovered} color="text-purple-600" bg="bg-purple-100" />
        <StatCard icon={Banknote} title="Estimated Value" value={`₹${demoUser.stats.estimatedValueRecovered.toLocaleString()}`} color="text-amber-600" bg="bg-amber-100" />
      </div>

      {/* Recent Devices */}
      <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Devices</h2>
      
      <div className="grid gap-4">
        {demoCases.map(deviceCase => (
          <Link key={deviceCase.id} to={`/diagnosis/${deviceCase.id}`} className="block group">
            <Card className="hover:shadow-md transition-shadow border-slate-200">
              <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-24 h-24 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                  <img src={deviceCase.device.image} alt={deviceCase.device.model} className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                        {deviceCase.device.brand} {deviceCase.device.model}
                      </h3>
                      <p className="text-sm text-slate-500 font-medium mt-1">Case: {deviceCase.id}</p>
                    </div>
                    <div className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full font-medium">
                      {deviceCase.lastUpdate}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700">Status: <span className="text-blue-600">{deviceCase.status}</span></span>
                      <span className="text-slate-500">{deviceCase.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${deviceCase.progress}%` }} 
                      />
                    </div>
                    <p className="text-xs text-slate-400 mt-2 font-medium tracking-wide">
                      AI Assessment → Technician Testing → Repair Decision
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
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

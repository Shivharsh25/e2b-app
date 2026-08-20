import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Leaf, Recycle, MonitorSmartphone, Banknote, PackageOpen, TrendingUp } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Impact() {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Impact</h1>
          <p className="text-slate-600 mt-1">See the environmental and economic value you've recovered.</p>
        </div>
        <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-medium text-sm border border-emerald-100 inline-flex items-center gap-2">
          <Leaf className="w-4 h-4" /> Eco-Contributor Level 3
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon={MonitorSmartphone} title="Devices Saved" value="14" color="text-blue-600" bg="bg-blue-100" />
        <StatCard icon={PackageOpen} title="Parts Recovered" value="42" color="text-purple-600" bg="bg-purple-100" />
        <StatCard icon={Banknote} title="Value Recovered" value="₹28.4K" color="text-emerald-600" bg="bg-emerald-100" />
        <StatCard icon={TrendingUp} title="Devices Reused" value="6" color="text-amber-600" bg="bg-amber-100" />
        <StatCard icon={Recycle} title="E-Waste Recycled" value="18 kg" color="text-slate-600" bg="bg-slate-200" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Simple Bar Chart: Repair vs Recovery */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle>Repair vs. Recovery (Last 12 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Bar label="Jan" val1={40} val2={20} />
              <Bar label="Feb" val1={50} val2={30} />
              <Bar label="Mar" val1={30} val2={45} />
              <Bar label="Apr" val1={60} val2={25} />
              <Bar label="May" val1={75} val2={40} />
              <Bar label="Jun" val1={45} val2={60} />
            </div>
            <div className="flex items-center gap-6 mt-6 justify-center text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div> Devices Repaired
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div> Devices Recovered
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Component Recovery Breakdown */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle>Components Recovered by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <ProgressRow label="RAM" percentage={85} value="12 items" color="bg-emerald-500" />
              <ProgressRow label="SSD/HDD" percentage={70} value="9 items" color="bg-blue-500" />
              <ProgressRow label="Displays" percentage={45} value="5 items" color="bg-indigo-500" />
              <ProgressRow label="Motherboards" percentage={30} value="3 items" color="bg-purple-500" />
              <ProgressRow label="Batteries (Safe)" percentage={60} value="7 items" color="bg-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center text-sm text-slate-500">
        <p>Estimated impact based on lifecycle analysis of typical electronic devices. See our methodology.</p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, title, value, color, bg }) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-4 sm:p-6">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${bg}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h4 className="text-xl sm:text-2xl font-bold text-slate-900">{value}</h4>
      </CardContent>
    </Card>
  );
}

function Bar({ label, val1, val2 }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-8 text-sm font-medium text-slate-500 text-right">{label}</div>
      <div className="flex-1 flex gap-1 h-6 items-end">
        <div className="bg-blue-500 rounded-sm hover:opacity-80 transition-opacity" style={{ width: `${val1}%` }}></div>
        <div className="bg-purple-500 rounded-sm hover:opacity-80 transition-opacity" style={{ width: `${val2}%` }}></div>
      </div>
    </div>
  );
}

function ProgressRow({ label, percentage, value, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm font-medium mb-2">
        <span className="text-slate-700">{label}</span>
        <span className="text-slate-900">{value}</span>
      </div>
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

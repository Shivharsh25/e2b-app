import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Search, Filter, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

const mockListings = [
  { id: 'E2B-CMP-001', name: '8GB DDR4 RAM', category: 'RAM', price: 900, condition: '96% Health', compatibility: 'DDR4 SODIMM', location: 'Bangalore, India', distance: '5 km', match: 94, isBestMatch: true },
  { id: 'E2B-CMP-012', name: '256GB NVMe SSD', category: 'SSD', price: 1200, condition: '91% Health', compatibility: 'M.2 NVMe', location: 'Mumbai, India', distance: '850 km', match: 82, isBestMatch: false },
  { id: 'E2B-CMP-045', name: '14" FHD Display Panel', category: 'Display', price: 1800, condition: 'Working', compatibility: 'Dell Latitude 5490', location: 'Delhi, India', distance: '1400 km', match: 76, isBestMatch: false },
  { id: 'E2B-CMP-088', name: 'Intel Core i5-8350U Board', category: 'Motherboard', price: 3500, condition: 'Working', compatibility: 'Latitude 5490', location: 'Bangalore, India', distance: '12 km', match: 91, isBestMatch: true },
];

const categories = ['All', 'RAM', 'SSD', 'Display', 'Motherboard', 'Keyboard', 'Battery', 'Other'];

export function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredListings = activeCategory === 'All' 
    ? mockListings 
    : mockListings.filter(l => l.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">B2B Marketplace</h1>
          <p className="text-slate-600 mt-1">Source verified recovered components for refurbishment.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search verified components..." 
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>
          <Button variant="outline" className="px-3" aria-label="Filters">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              activeCategory === cat 
                ? "bg-slate-900 text-white" 
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Main Feed */}
        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
          {filteredListings.map(listing => (
            <Card key={listing.id} className="border border-slate-200 hover:shadow-lg transition-shadow group overflow-hidden flex flex-col">
              <div className="h-40 bg-slate-100 relative">
                {listing.isBestMatch && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1 z-10">
                    <Sparkles className="w-3 h-3" /> Best Match
                  </div>
                )}
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                  <span className="font-medium text-lg">{listing.category}</span>
                </div>
              </div>
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Link to={`/component/${listing.id}`}>
                    <h3 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">
                      {listing.name}
                    </h3>
                  </Link>
                  <span className="font-bold text-emerald-600 text-lg">₹{listing.price}</span>
                </div>
                
                <div className="text-sm text-slate-500 mb-4 flex-1">
                  <p className="mb-1">Compat: {listing.compatibility}</p>
                  <p className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> {listing.condition}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" /> {listing.distance}
                  </div>
                  <Button size="sm">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {filteredListings.length === 0 && (
            <div className="sm:col-span-2 py-16 text-center bg-white rounded-2xl border border-dashed border-slate-200">
              <PackageOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900">No components found</h3>
              <p className="text-slate-500 mt-1">We couldn't find a matching component yet.</p>
              <Button variant="outline" className="mt-6" onClick={() => setActiveCategory('All')}>Try another search</Button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-emerald-50 border-emerald-100">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900">AI Buyer Matching</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                E2B recommends buyers and parts based on your typical repair jobs and location.
              </p>
              <div className="space-y-3">
                {mockListings.filter(l => l.isBestMatch).map(match => (
                  <div key={match.id} className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-sm text-slate-900">{match.category}</span>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">{match.match}% Match</span>
                    </div>
                    <p className="text-xs text-slate-500">Perfect for your recent Latitude cases. Only {match.distance} away.</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

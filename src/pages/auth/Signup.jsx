import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function Signup() {
  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <Leaf className="w-10 h-10 text-emerald-500" />
          <span className="text-3xl font-bold text-slate-900 tracking-tight">E2B</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-0 shadow-xl shadow-slate-200/50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create your account</CardTitle>
            <CardDescription>
              Join the electronic lifecycle intelligence network.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <Input label="Full name" type="text" placeholder="Alex Walker" />
              <Input label="Email address" type="email" placeholder="you@example.com" />
              <Input label="Password" type="password" placeholder="••••••••" />
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  I am a...
                </label>
                <select className="flex h-11 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                  <option>Device Owner</option>
                  <option>Technician</option>
                  <option>Repair Business</option>
                  <option>Component Buyer</option>
                </select>
              </div>

              <div className="flex items-start mt-4">
                <input
                  id="terms"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-slate-600">
                  I agree to the <a href="#" className="text-emerald-600 hover:underline">Terms of Service</a> and <a href="#" className="text-emerald-600 hover:underline">Privacy Policy</a>.
                </label>
              </div>

              <div className="pt-2">
                <Link to="/dashboard" className="block">
                  <Button fullWidth>Create account</Button>
                </Link>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-500">
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function ResetPassword() {
  const [password, setPassword] = useState('');
  
  // Simple strength indicator
  const strength = Math.min(password.length * 10, 100);
  let strengthColor = 'bg-slate-200';
  if (strength > 0) strengthColor = 'bg-critical';
  if (strength > 40) strengthColor = 'bg-warning';
  if (strength > 70) strengthColor = 'bg-emerald-500';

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
            <CardTitle className="text-2xl">Create new password</CardTitle>
            <CardDescription>
              Your new password must be different from previous used passwords.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div>
                <Input 
                  label="New password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${strengthColor}`} 
                    style={{ width: `${strength}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-slate-500 text-right">Password strength</p>
              </div>

              <Input label="Confirm new password" type="password" placeholder="••••••••" />
              
              <div className="pt-2">
                <Link to="/login" className="block">
                  <Button fullWidth>Reset password</Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import api from '../utils/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Notification from '../components/Notification';
import { validatePassword } from '../utils/validation';
import { KeyRound, Lock, CheckCircle2, Check, X } from 'lucide-react';

const ChangePasswordPage = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Live validation rules flags
  const passLength = newPassword.length >= 8 && newPassword.length <= 16;
  const passUpper = /[A-Z]/.test(newPassword);
  const passSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword);
  const passMatch = newPassword && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!currentPassword) {
      setError('Please enter your current password.');
      return;
    }

    const passErr = validatePassword(newPassword);
    if (passErr) {
      setError(passErr);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation password do not match.');
      return;
    }

    setLoading(true);

    try {
      await api.post('/auth/change-password', {
        currentPassword,
        newPassword
      });

      setSuccess('Your password has been changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error('Error changing password:', err);
      setError(err.response?.data?.message || 'Failed to change password. Please verify your current password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <Card padding="p-0" className="shadow-xl">
        <div className="bg-slate-900 p-6 text-white text-center">
          <div className="inline-flex bg-blue-600 p-3.5 rounded-2xl mb-2 text-white shadow-md">
            <KeyRound className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Change Password</h1>
          <p className="text-xs text-slate-400 mt-1">
            Update login security password credentials
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <Notification message={error} type="error" onClose={() => setError('')} />
          <Notification message={success} type="success" onClose={() => setSuccess('')} />

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <Input
              label="Current Password"
              type="password"
              name="currentPassword"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              icon={Lock}
              required
            />

            <Input
              label="New Password"
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="8-16 chars, 1 Uppercase, 1 Special"
              icon={Lock}
              required
            />

            {/* Password rules indicator */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-[11px] space-y-1">
              <span className="font-semibold text-slate-600 block mb-1">New Password Rules:</span>
              <div className="grid grid-cols-1 gap-1">
                <div className={`flex items-center ${passLength ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                  {passLength ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                  8 to 16 characters
                </div>
                <div className={`flex items-center ${passUpper ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                  {passUpper ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                  At least 1 Uppercase letter (A-Z)
                </div>
                <div className={`flex items-center ${passSpecial ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                  {passSpecial ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                  At least 1 Special character (e.g. !@#$)
                </div>
              </div>
            </div>

            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              icon={Lock}
              required
            />

            {confirmPassword && (
              <div className="text-[11px]">
                {passMatch ? (
                  <span className="text-emerald-600 font-semibold flex items-center">
                    <Check className="h-3 w-3 mr-1" /> Passwords match
                  </span>
                ) : (
                  <span className="text-red-500 font-semibold">Passwords do not match</span>
                )}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full mt-2"
              icon={CheckCircle2}
            >
              Update Password
            </Button>

          </form>
        </div>
      </Card>
    </div>
  );
};

export default ChangePasswordPage;

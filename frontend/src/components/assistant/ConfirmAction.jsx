import React, { useState } from 'react';
import api from '../../utils/api';
import Button from '../ui/Button';
import { AlertTriangle, Check, X } from 'lucide-react';

const ConfirmAction = ({ actionRequired, onResolved }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const res = await api.post('/assistant/actions/confirm', {
        actionType: actionRequired.type,
        params: actionRequired.params
      });
      onResolved(`Action confirmed and executed: ${res.data.message}`);
    } catch (err) {
      console.error('Error confirming assistant action:', err);
      onResolved(`Action execution failed: ${err.response?.data?.message || 'Error occurred.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    onResolved('Action cancelled by user.');
  };

  return (
    <div className="my-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-2">
      <div className="flex items-center space-x-1.5 text-amber-800 font-bold">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <span>Action Confirmation Required</span>
      </div>
      <p className="text-slate-700">
        Operation: <span className="font-mono font-bold text-slate-900">{actionRequired.type}</span>
      </p>
      <div className="bg-white p-2 rounded-lg border border-amber-100 font-mono text-[11px] text-slate-600 overflow-x-auto">
        {JSON.stringify(actionRequired.params, null, 2)}
      </div>
      <div className="flex justify-end space-x-2 pt-1">
        <Button size="xs" variant="outline" onClick={handleCancel} isDisabled={loading} icon={X}>
          Cancel
        </Button>
        <Button size="xs" variant="primary" onClick={handleConfirm} isLoading={loading} icon={Check}>
          Confirm Action
        </Button>
      </div>
    </div>
  );
};

export default ConfirmAction;

import React, { useState, useCallback, useMemo } from 'react';
import { type User } from '@/types/users';

interface EditUserFormProps {
  user: User;
  onSubmit: (data: Partial<User>) => void;
  onCancel: () => void;
  isSaving: boolean;
}

export const EditUserForm: React.FC<EditUserFormProps> = ({
  user,
  onSubmit,
  onCancel,
  isSaving,
}) => {
  const [formData, setFormData] = useState<Partial<User>>({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    jobTitle: user.jobTitle,
    department: user.department,
    phone: user.phone,
    city: user.city,
    country: user.country,
    status: user.status,
  });

  // Haqiqiy o'zgarish bo'lganini aniqlash (Deep equality check o'rniga oddiy stringify)
  const isDirty = useMemo(() => {
    const originalData = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      jobTitle: user.jobTitle,
      department: user.department,
      phone: user.phone,
      city: user.city,
      country: user.country,
      status: user.status,
    };
    return JSON.stringify(formData) !== JSON.stringify(originalData);
  }, [formData, user]);

  const handleChange = useCallback((field: keyof User, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDirty || isSaving) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex items-center gap-5 p-4 bg-gray-50 rounded-2xl border border-gray-100">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.firstName}
            className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-gray-900 leading-tight">
            {user.firstName} {user.lastName}
          </h4>
          <p className="text-xs font-mono text-gray-400 mt-1">ID: {user.id}</p>
        </div>
      </div>

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label="First Name"
          value={formData.firstName || ''}
          onChange={(v) => handleChange('firstName', v)}
          disabled={isSaving}
          required
        />
        <FormField
          label="Last Name"
          value={formData.lastName || ''}
          onChange={(v) => handleChange('lastName', v)}
          disabled={isSaving}
          required
        />
        <div className="md:col-span-2">
          <FormField
            label="Email Address"
            type="email"
            value={formData.email || ''}
            onChange={(v) => handleChange('email', v)}
            disabled={isSaving}
            required
          />
        </div>
        <FormField
          label="Job Title"
          value={formData.jobTitle || ''}
          onChange={(v) => handleChange('jobTitle', v)}
          disabled={isSaving}
        />
        <FormField
          label="Department"
          value={formData.department || ''}
          onChange={(v) => handleChange('department', v)}
          disabled={isSaving}
        />
        <FormField
          label="Phone Number"
          type="tel"
          value={formData.phone || ''}
          onChange={(v) => handleChange('phone', v)}
          disabled={isSaving}
        />
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Account Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            disabled={isSaving}
            className="w-full px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none appearance-none cursor-pointer disabled:bg-gray-50 disabled:cursor-not-allowed"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50"
        >
          Discard
        </button>
        <button
          type="submit"
          disabled={isSaving || !isDirty}
          className={`
            px-8 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-100 transition-all active:scale-95
            flex items-center gap-2
            ${!isDirty || isSaving 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none' 
              : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200'}
          `}
        >
          {isSaving && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
          {isSaving ? 'Updating...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

// --- FormField Sub-component ---
interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  disabled?: boolean;
  required?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChange,
  type = 'text',
  disabled = false,
  required = false,
}) => (
  <div className="flex flex-col">
    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      required={required}
      className="px-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none disabled:bg-gray-50 disabled:text-gray-400"
      placeholder={`Enter ${label.toLowerCase()}...`}
    />
  </div>
);
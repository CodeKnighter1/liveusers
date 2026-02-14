import React, { useState, useCallback } from 'react';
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
  const [formData, setFormData] = useState({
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

  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = useCallback(
    (field: keyof typeof formData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setHasChanges(true);
    },
    []
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!hasChanges) return;
      onSubmit(formData);
    },
    [formData, hasChanges, onSubmit]
  );

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <img
          src={user.avatar}
          alt={`${user.firstName} ${user.lastName}`}
          style={{ width: '64px', height: '64px', borderRadius: '50%' }}
        />
        <div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>User ID</div>
          <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{user.id}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <FormField
            label="First Name"
            value={formData.firstName}
            onChange={(value) => handleChange('firstName', value)}
            disabled={isSaving}
            required
          />
          <FormField
            label="Last Name"
            value={formData.lastName}
            onChange={(value) => handleChange('lastName', value)}
            disabled={isSaving}
            required
          />
        </div>

        <FormField
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) => handleChange('email', value)}
          disabled={isSaving}
          required
        />

        <FormField
          label="Job Title"
          value={formData.jobTitle}
          onChange={(value) => handleChange('jobTitle', value)}
          disabled={isSaving}
        />

        <FormField
          label="Department"
          value={formData.department}
          onChange={(value) => handleChange('department', value)}
          disabled={isSaving}
        />

        <FormField
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(value) => handleChange('phone', value)}
          disabled={isSaving}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <FormField
            label="City"
            value={formData.city}
            onChange={(value) => handleChange('city', value)}
            disabled={isSaving}
          />
          <FormField
            label="Country"
            value={formData.country}
            onChange={(value) => handleChange('country', value)}
            disabled={isSaving}
          />
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: 500,
              marginBottom: '0.5rem',
              color: '#333',
            }}
          >
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            disabled={isSaving}
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '0.875rem',
              border: '1px solid #d0d0d0',
              borderRadius: '6px',
              backgroundColor: isSaving ? '#f5f5f5' : 'white',
              cursor: isSaving ? 'not-allowed' : 'pointer',
            }}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          justifyContent: 'flex-end',
          marginTop: '2rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '0.875rem',
            fontWeight: 500,
            border: '1px solid #d0d0d0',
            borderRadius: '6px',
            backgroundColor: 'white',
            color: '#666',
            cursor: isSaving ? 'not-allowed' : 'pointer',
            opacity: isSaving ? 0.5 : 1,
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSaving || !hasChanges}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '0.875rem',
            fontWeight: 500,
            border: 'none',
            borderRadius: '6px',
            backgroundColor: isSaving || !hasChanges ? '#ccc' : '#2196f3',
            color: 'white',
            cursor: isSaving || !hasChanges ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          {isSaving ? (
            <>
              <Spinner />
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </div>
    </form>
  );
};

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
}) => {
  return (
    <div>
      <label
        style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: 500,
          marginBottom: '0.5rem',
          color: '#333',
        }}
      >
        {label}
        {required && <span style={{ color: '#c62828' }}> *</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        required={required}
        style={{
          width: '100%',
          padding: '0.75rem',
          fontSize: '0.875rem',
          border: '1px solid #d0d0d0',
          borderRadius: '6px',
          outline: 'none',
          backgroundColor: disabled ? '#f5f5f5' : 'white',
          cursor: disabled ? 'not-allowed' : 'text',
          boxSizing: 'border-box',
        }}
        onFocus={(e) => {
          if (!disabled) {
            e.target.style.borderColor = '#2196f3';
            e.target.style.boxShadow = '0 0 0 3px rgba(33, 150, 243, 0.1)';
          }
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#d0d0d0';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
};

const Spinner: React.FC = () => {
  return (
    <div
      style={{
        width: '16px',
        height: '16px',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        borderTopColor: 'white',
        borderRadius: '50%',
        animation: 'spin 0.6s linear infinite',
      }}
    >
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};
import React, { Component, type ReactNode } from 'react';
import { ErrorState } from './EmptyState';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;  // Ixtiyoriy, tashqi komponent sifatida fallback berish imkoniyati
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };  // Keyingi renderda xatolik interfeysini ko'rsatish uchun holatni yangilaymiz
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {  // Agar props orqali maxsus fallback berilgan bo'lsa, shuni ko'rsatamiz
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-6">
          <ErrorState 
            error={this.state.error?.message || "An unexpected system error occurred."} 
            onRetry={this.handleReset}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
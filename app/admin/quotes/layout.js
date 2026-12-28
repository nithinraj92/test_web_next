import { Suspense } from 'react';
import QuotesAuthGuard from './QuotesAuthGuard';

export default function QuotesLayout({ children }) {
  return (
    <Suspense fallback={<p>Checking admin access...</p>}>
      <QuotesAuthGuard>
        {children}
      </QuotesAuthGuard>
    </Suspense>
  );
}
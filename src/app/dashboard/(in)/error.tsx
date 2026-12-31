'use client';

import { Btn, Empty } from '@/components/dashboard/ui';

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <Empty title="The backend did not answer">
      <p>Nothing is lost. Give it a moment and try again.</p>
      <Btn className="mt-5" onClick={reset}>
        Try again
      </Btn>
    </Empty>
  );
}

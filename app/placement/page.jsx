import { AppShell } from '@/components/ui/AppShell';
import { PlacementForm } from '@/components/PlacementForm';

export default function PlacementPage() {
  return (
    <AppShell
      title="Placement Predictor"
      subtitle="Check your profile against the current scoring rules and get practical guidance on what to improve next."
      badge="Career prep"
    >
      <PlacementForm />
    </AppShell>
  );
}

import { AppShell } from '@/components/ui/AppShell';
import { ChatWindow } from '@/components/ChatWindow';

export default function ChatbotPage() {
  return (
    <AppShell
      title="AI Tutor Chat"
      subtitle="Ask study questions, request explanations, and keep the conversation flowing in a cleaner chat workspace."
      badge="Tutor"
    >
      <ChatWindow />
    </AppShell>
  );
}

import { LayoutDashboard, UploadCloud, Layers, FileText, MessageSquare, Target, Bot, Sparkles } from 'lucide-react';

export const sidebarLinks = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, blip: 'Live overview' },
  { name: 'Upload', href: '/upload', icon: UploadCloud, blip: 'Add notes' },
  { name: 'Flashcards', href: '/flashcards', icon: Layers, blip: 'Study deck' },
  { name: 'Summarizer', href: '/summarizer', icon: FileText, blip: 'Key ideas' },
  { name: 'Chatbot', href: '/chatbot', icon: MessageSquare, blip: 'Ask AI' },
  { name: 'Placement', href: '/placement', icon: Target, blip: 'Career prep' },
];

export const landingFeatures = [
  {
    title: 'Upload and organize notes',
    text: 'Send PDFs into your workspace and keep extracted text ready for every study tool.',
    icon: UploadCloud,
    tone: 'from-primary/20 to-transparent',
  },
  {
    title: 'Summaries and flashcards',
    text: 'Turn dense study material into quick takeaways and revision-ready cards in one flow.',
    icon: Layers,
    tone: 'from-accent/20 to-transparent',
  },
  {
    title: 'Tutor and placement coach',
    text: 'Chat with AI for concepts, practice questions, and placement readiness feedback.',
    icon: Bot,
    tone: 'from-success/20 to-transparent',
  },
];

export const landingHighlights = [
  {
    title: 'Summaries that feel usable',
    text: 'Key bullets first, then full condensed notes.',
    icon: FileText,
    cardClass: 'from-primary/10 via-surface to-surface',
    iconClass: 'bg-primary/10 text-primary',
  },
  {
    title: 'Flashcards with momentum',
    text: 'Flip, progress, and revise inside a focused study deck.',
    icon: Layers,
    cardClass: 'from-accent/10 via-surface to-surface',
    iconClass: 'bg-accent/10 text-violet-300',
  },
  {
    title: 'Placement readiness check',
    text: 'Profile scoring plus improvement feedback in the same workspace.',
    icon: Target,
    cardClass: 'from-success/10 via-surface to-surface',
    iconClass: 'bg-success/10 text-success',
  },
];

export const quickActions = [
  { title: 'Upload new notes', href: '/upload', icon: UploadCloud, text: 'Push lecture PDFs into the hub.' },
  { title: 'Generate flashcards', href: '/flashcards', icon: Layers, text: 'Turn notes into revision cards.' },
  { title: 'Summarize a chapter', href: '/summarizer', icon: FileText, text: 'Condense long material fast.' },
  { title: 'Ask the tutor', href: '/chatbot', icon: MessageSquare, text: 'Get help on any concept.' },
];

export const brandMark = Sparkles;

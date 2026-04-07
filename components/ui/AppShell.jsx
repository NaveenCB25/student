import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function AppShell({ title, subtitle, badge, actions, children }) {
  return (
    <div className="page-shell lg:pl-[272px]">
      <Sidebar />
      <div className="min-h-screen">
        <Navbar title={title} subtitle={subtitle} badge={badge} actions={actions} />
        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

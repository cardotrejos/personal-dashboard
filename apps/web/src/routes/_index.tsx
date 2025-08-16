import type { Route } from "./+types/_index";
import { QuickNotes } from "../components/quick-notes";

const TITLE_TEXT = `
 ██████╗ ███████╗████████╗████████╗███████╗██████╗
 ██╔══██╗██╔════╝╚══██╔══╝╚══██╔══╝██╔════╝██╔══██╗
 ██████╔╝█████╗     ██║      ██║   █████╗  ██████╔╝
 ██╔══██╗██╔══╝     ██║      ██║   ██╔══╝  ██╔══██╗
 ██████╔╝███████╗   ██║      ██║   ███████╗██║  ██║
 ╚═════╝ ╚══════╝   ╚═╝      ╚═╝   ╚══════╝╚═╝  ╚═╝

 ████████╗    ███████╗████████╗ █████╗  ██████╗██╗  ██╗
 ╚══██╔══╝    ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝
    ██║       ███████╗   ██║   ███████║██║     █████╔╝
    ██║       ╚════██║   ██║   ██╔══██║██║     ██╔═██╗
    ██║       ███████║   ██║   ██║  ██║╚██████╗██║  ██╗
    ╚═╝       ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
 `;

export function meta({}: Route.MetaArgs) {
  return [{ title: "personal-daily-dashboard" }, { name: "description", content: "personal-daily-dashboard is a web application" }];
}

export default function Home() {

  return (
    <div className="container mx-auto max-w-6xl px-4 py-2">
      <pre className="overflow-x-auto font-mono text-sm mb-6">{TITLE_TEXT}</pre>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <section className="rounded-lg border p-4">
          <h2 className="mb-2 font-medium">API Status</h2>
        </section>
        
        {/* Quick Notes Widget */}
        <div className="md:col-span-1 lg:col-span-1">
          <QuickNotes />
        </div>
      </div>
    </div>
  );
}

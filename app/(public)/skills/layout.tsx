import LandingFooter from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main className="min-h-[76dvh] max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>
      <footer>
        <LandingFooter />
      </footer>
    </div>
  );
}

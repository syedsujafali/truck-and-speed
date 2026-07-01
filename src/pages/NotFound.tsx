import Layout from "../components/layout/Layout";
import Seo from "../components/Seo";
import MagneticButton from "../components/ui/MagneticButton";
import { images } from "../data/media";

export default function NotFound() {
  return (
    <Layout>
      <Seo title="Page Not Found" description="The page you're looking for could not be found." path="/404" />
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-grid opacity-25" />
        <img src={images.heroNightHighway} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/70" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/25 blur-[130px]" />
        <div className="relative z-10 px-6 text-center">
          <p className="font-display text-8xl font-semibold text-volt sm:text-9xl">404</p>
          <h1 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">Wrong Turn Somewhere</h1>
          <p className="mt-4 text-slate-light">The page you're looking for has been moved, renamed, or doesn't exist.</p>
          <div className="mt-10">
            <MagneticButton to="/" variant="volt">
              Back to Home
            </MagneticButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}

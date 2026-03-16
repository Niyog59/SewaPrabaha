/**
 * SewaPrabaha — Home Page
 *
 * Landing page with:
 * - Hero section with tagline and search bar (M9)
 * - Category browse cards (M9)
 * - Featured services grid (M9)
 *
 * For now, this is a placeholder that confirms the frontend is running.
 */

export default function HomePage() {
  return (
    <div className="container-content py-16">
      {/* Placeholder — will be replaced by HeroSection + CategoryBrowse + ServiceGrid in M9 */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-primary">
          SewaPrabaha
        </h1>
        <p className="text-xl text-text-light max-w-2xl mx-auto">
          Connect with trusted Nepali service providers worldwide.
          Find pundits, fitness trainers, astrologers, tutors and more.
        </p>
        <div className="flex justify-center gap-4">
          <button className="btn-accent">
            Find Services
          </button>
          <button className="btn-ghost">
            Become a Provider
          </button>
        </div>

        {/* Status badge — remove after M9 is built */}
        <div className="mt-12 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Frontend is running — M0 scaffold complete
        </div>
      </div>
    </div>
  );
}

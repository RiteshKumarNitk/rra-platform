import Link from "next/link";
import { ArrowRight, Medal, Users, Trophy, Building2, ChevronRight, Calendar, Newspaper, Heart, Image as ImageIcon } from "lucide-react";
import { STATISTICS, SITE_CONFIG } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header / Nav */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-primary/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-sm font-bold text-white">
              RRA
            </div>
            <span className="hidden text-lg font-heading font-bold text-white sm:block">
              Rajasthan Racquetball
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/about" className="text-sm text-gray-300 transition hover:text-white">About</Link>
            <Link href="/tournaments" className="text-sm text-gray-300 transition hover:text-white">Tournaments</Link>
            <Link href="/membership" className="text-sm text-gray-300 transition hover:text-white">Membership</Link>
            <Link href="/news" className="text-sm text-gray-300 transition hover:text-white">News</Link>
            <Link href="/gallery" className="text-sm text-gray-300 transition hover:text-white">Gallery</Link>
            <Link href="/contact" className="text-sm text-gray-300 transition hover:text-white">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="hidden text-sm text-gray-300 transition hover:text-white sm:block"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-white transition hover:bg-secondary/90"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center bg-primary overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(234,88,12,0.3) 0%, transparent 50%),
                              radial-gradient(circle at 75% 75%, rgba(245,158,11,0.3) 0%, transparent 50%)`,
          }} />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <Medal className="h-4 w-4" />
            Official Governing Body — {SITE_CONFIG.shortName}
          </div>
          <h1 className="mb-6 text-4xl font-heading font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Racquetball{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Rajasthan
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-300 sm:text-xl">
            Empowering athletes, building champions, and growing racquetball across
            {STATISTICS.districts} districts of Rajasthan. Join the fastest-growing sports
            community in the state.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/25"
            >
              Become a Member
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-6 w-6 rotate-90 text-white/50" />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative -mt-20 pb-20">
        <div className="container px-4">
          <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-8 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, value: STATISTICS.players, label: "Registered Players" },
              { icon: Trophy, value: STATISTICS.coaches, label: "Certified Coaches" },
              { icon: Building2, value: STATISTICS.academies, label: "Academies" },
              { icon: Medal, value: STATISTICS.districts.toString(), label: "Districts Covered" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center p-4 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                  <stat.icon className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-3xl font-heading font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-heading font-bold text-primary sm:text-4xl">
                Latest News
              </h2>
              <p className="mt-2 text-gray-600">
                Stay updated with the latest from Rajasthan racquetball.
              </p>
            </div>
            <Link
              href="/news"
              className="hidden items-center gap-1 text-sm font-semibold text-secondary transition hover:text-secondary/80 sm:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
                  <Newspaper className="h-12 w-12 text-gray-300" />
                </div>
                <div className="p-5">
                  <div className="mb-2 inline-flex rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Announcement
                  </div>
                  <h3 className="font-heading font-semibold text-primary group-hover:text-secondary">
                    News article title coming soon
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                    Stay tuned for the latest updates from Rajasthan Racquetball Association.
                  </p>
                  <div className="mt-4 text-xs text-gray-400">Coming soon</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/news"
              className="inline-flex items-center gap-1 text-sm font-semibold text-secondary"
            >
              View All News <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-heading font-bold text-primary sm:text-4xl">
                Upcoming Tournaments
              </h2>
              <p className="mt-2 text-gray-600">
                Register now for upcoming tournaments across Rajasthan.
              </p>
            </div>
            <Link
              href="/tournaments"
              className="hidden items-center gap-1 text-sm font-semibold text-secondary transition hover:text-secondary/80 sm:flex"
            >
              All Tournaments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
                <div className="flex items-center gap-3 bg-gradient-to-r from-primary to-primary/80 p-5 text-white">
                  <Calendar className="h-10 w-10 text-accent" />
                  <div>
                    <div className="text-sm opacity-80">Season {new Date().getFullYear()}</div>
                    <div className="text-lg font-heading font-bold">Tournament {i}</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="mb-3 space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-secondary" />
                      <span>Category: TBD</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-secondary" />
                      <span>Venue: TBD</span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 text-center">
                    <div className="text-xs text-gray-500">Tournament dates coming soon</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/tournaments"
              className="inline-flex items-center gap-1 text-sm font-semibold text-secondary"
            >
              All Tournaments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-heading font-bold text-primary sm:text-4xl">
              Complete Sports Management Ecosystem
            </h2>
            <p className="mt-4 text-gray-600">
              Everything you need to participate, compete, and grow in Rajasthan racquetball.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Tournaments",
                desc: "Register for tournaments, view fixtures, track results, and earn rankings across the state.",
                href: "/tournaments",
                icon: Trophy,
              },
              {
                title: "Player Development",
                desc: "Get certified, track your progress, and connect with top coaches across Rajasthan.",
                href: "/players",
                icon: Users,
              },
              {
                title: "Membership",
                desc: "Join as an individual, club, school, or academy and unlock exclusive benefits.",
                href: "/membership",
                icon: Medal,
              },
              {
                title: "Coach Network",
                desc: "Connect with certified coaches, access training resources, and advance your career.",
                href: "/coaches",
                icon: Users,
              },
              {
                title: "District Associations",
                desc: "Find and connect with your district association for local tournaments and events.",
                href: "/districts",
                icon: Building2,
              },
              {
                title: "Verification Portal",
                desc: "Verify player, coach, and membership certificates with our secure QR system.",
                href: "/verify",
                icon: ImageIcon,
              },
            ].map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
                  <feature.icon className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-primary group-hover:text-secondary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feature.desc}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-secondary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20">
        <div className="container px-4">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-heading font-bold text-primary sm:text-4xl">
                Gallery
              </h2>
              <p className="mt-2 text-gray-600">
                Moments from our tournaments and events.
              </p>
            </div>
            <Link
              href="/gallery"
              className="hidden items-center gap-1 text-sm font-semibold text-secondary transition hover:text-secondary/80 sm:flex"
            >
              View Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10"
              >
                <div className="flex h-full items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-gray-300" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1 text-sm font-semibold text-secondary"
            >
              View Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sponsors & Partners */}
      <section className="border-t border-gray-100 bg-white py-16">
        <div className="container px-4">
          <h2 className="mb-8 text-center text-2xl font-heading font-bold text-primary">
            Our Partners & Sponsors
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {["Partner 1", "Partner 2", "Partner 3", "Partner 4", "Partner 5"].map(
              (partner) => (
                <div
                  key={partner}
                  className="flex h-16 w-32 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-sm font-medium text-gray-400"
                >
                  {partner}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="bg-gradient-to-r from-primary to-primary/95 py-20">
        <div className="container px-4 text-center">
          <Medal className="mx-auto mb-4 h-12 w-12 text-accent" />
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Become a Member Today
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-300">
            Join the Rajasthan Racquetball Association and unlock exclusive benefits,
            tournament access, and coaching resources.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-8 py-3.5 text-base font-semibold text-white transition hover:bg-secondary/90"
            >
              View Membership Plans
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="bg-secondary py-20">
        <div className="container px-4 text-center">
          <Heart className="mx-auto mb-4 h-12 w-12 text-white" />
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Support Racquetball Rajasthan
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/80">
            Your contribution helps us develop players, organize tournaments, and
            grow the sport across Rajasthan.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-secondary transition hover:bg-white/90"
            >
              Donate Now
              <Heart className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-primary py-20">
        <div className="container px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
            Ready to Make Your Mark?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Join the Rajasthan Racquetball Association today and be part of
            something extraordinary.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-8 py-3.5 text-base font-semibold text-white transition hover:bg-secondary/90"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-primary pt-16 pb-8">
        <div className="container px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-white">
                  RRA
                </div>
                <span className="font-heading font-bold text-white">
                  {SITE_CONFIG.shortName}
                </span>
              </div>
              <p className="text-sm text-gray-400">{SITE_CONFIG.tagline}</p>
            </div>
            <div>
              <h4 className="mb-4 font-heading font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/tournaments" className="hover:text-white transition">Tournaments</Link></li>
                <li><Link href="/membership" className="hover:text-white transition">Membership</Link></li>
                <li><Link href="/news" className="hover:text-white transition">News</Link></li>
                <li><Link href="/gallery" className="hover:text-white transition">Gallery</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-heading font-semibold text-white">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/rules" className="hover:text-white transition">Rules & Policies</Link></li>
                <li><Link href="/court-specifications" className="hover:text-white transition">Court Specs</Link></li>
                <li><Link href="/verify" className="hover:text-white transition">Certificate Verification</Link></li>
                <li><Link href="/governance" className="hover:text-white transition">Governance</Link></li>
                <li><Link href="/anti-doping" className="hover:text-white transition">Anti-Doping</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-heading font-semibold text-white">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>{SITE_CONFIG.address}</li>
                <li>{SITE_CONFIG.email}</li>
                <li>{SITE_CONFIG.phone}</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

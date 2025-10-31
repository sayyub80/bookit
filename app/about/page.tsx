import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About BookIt",
  description: "Learn more about our mission to provide the best experiences.",
};

// Feature Card Component
function FeatureCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col items-center text-center">
      <div className="bg-indigo-100 text-indigo-600 rounded-full p-4 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600">{children}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-extrabold text-slate-800 mb-4 text-balance">
            Our Mission
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-balance">
            To make discovering and booking unforgettable travel experiences
            seamless, accessible, and exciting for everyone.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10">
        <div className="space-y-16">
          {/* Our Story Section */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 lg:flex lg:items-center lg:gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">
                Who We Are
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>BookIt</strong> was founded by a team of passionate
                travelers who believed that booking an adventure should be as
                simple as booking a flight. We were tired of sifting through
                outdated websites and confusing booking forms.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We've partnered with the best local guides and operators across
                India to curate a collection of high-quality, verified
                experiences. From the serene backwaters of Kerala to the
                majestic peaks of the Himalayas, we're here to connect you with
                your next great story.
              </p>
            </div>
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <img
                src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800"
                alt="Team working"
                className="rounded-xl shadow-md object-cover w-full h-64"
              />
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div>
            <h2 className="text-3xl font-bold text-slate-800 text-center mb-10">
              Why Book With Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                }
                title="Verified Experiences"
              >
                Every experience on our platform is hand-picked and verified
                by our team for quality and safety.
              </FeatureCard>
              <FeatureCard
                icon={
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H7a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                }
                title="Seamless Booking"
              >
                Our flow is designed to be fast, simple, and secure. Book
                your next adventure in just a few clicks.
              </FeatureCard>
              <FeatureCard
                icon={
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                }
                title="24/7 Support"
              >
                Our support team is always available to help you with any
                questions or issues, any time of the day.
              </FeatureCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
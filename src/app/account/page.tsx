import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Your Axis Meter Account | Axis Meter Solutions",
  description: "Log in to see your utility bills and usage, or set up an account for a new home or business.",
  path: "/account",
});

const LOG_IN_URL = "https://myaccount.axismeter.com";
/** The application form in the current portal. Change this one line when sign-up moves. */
const SIGN_UP_URL = "https://myaccount.axismeter.com/signup";

const button =
  "inline-flex min-h-13 items-center justify-center rounded-lg border px-7 py-2 text-lg font-semibold text-navy transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy mt-auto sm:min-w-50 sm:self-start";

/** Where Log In leads: people with an account go to the portal, people moving in go to sign-up. */
export default function AccountPage() {
  return (
    <>
      <section className="bg-linear-to-br from-navy to-navy-light">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">
            Your <span className="text-accent">Axis Meter</span> account
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-300">
            Log in to see your bills and usage, or set up an account for a new home or business.
          </p>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 pt-6 pb-10 sm:px-6 md:grid-cols-2 md:gap-6 md:pt-10 md:pb-20 lg:px-8">
          <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">I have an account</h2>
            <p className="text-gray-600">See your bills, your usage and your payments.</p>
            <a href={LOG_IN_URL} className={`${button} border-navy bg-white hover:bg-gray-50`}>
              Log in
            </a>
          </div>
          <div className="flex flex-col gap-4 rounded-xl border border-t-4 border-gray-200 border-t-accent-dark bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900">I am moving in</h2>
            <p className="text-gray-600">
              Set up a utility account for your new home or business. Have your move-in date and your ID ready.
            </p>
            <a href={SIGN_UP_URL} className={`${button} border-accent-dark bg-accent hover:bg-accent-dark`}>
              Set up an account
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

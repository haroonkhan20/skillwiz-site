import Image from "next/image";
import Link from "next/link";

export default function LoginSection() {
  return (
    <section className="bg-[#000c2a] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-xl md:flex-row">
          <div className="relative min-h-64 w-full bg-[#f7fafc] md:min-h-[390px] md:w-1/2">
            <Image
              src="/images/homepage/Carousel/Drivers License.jpg"
              alt="A driving licence, one example of a verified skill credential"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex w-full items-center bg-[#00418d] p-7 sm:p-9 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">
                Sign in to SkillKwiz
              </h2>
              <form action="/services" className="space-y-4">
                <label className="sr-only" htmlFor="home-email">Email</label>
                <input
                  id="home-email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <label className="sr-only" htmlFor="home-password">Password</label>
                <input
                  id="home-password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <div className="flex items-center justify-between gap-3 text-sm text-white">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4" />
                    Remember me
                  </label>
                  <Link href="/services" className="underline underline-offset-2">
                    Forgot password?
                  </Link>
                </div>
                <Link
                  href="/services"
                  className="flex w-full justify-center rounded-md bg-[#f73e5d] p-3 font-medium text-white transition hover:bg-[#dc3150]"
                >
                  Sign In
                </Link>
                <p className="pt-2 text-center text-sm text-white">
                  New to SkillKwiz?{" "}
                  <Link href="/services#signup" className="font-semibold text-[#f6c648] underline underline-offset-2">
                    Sign up
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

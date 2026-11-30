import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="px-0 pb-8 pt-24 sm:pt-28">
        <LetterCarousel />
        <div className="mx-auto mt-5 max-w-7xl px-6 text-center">
          <p className="text-sm font-medium text-[#335f92] sm:text-base">
            SkillKwiz - Verified Skills, Simplified Hiring
          </p>
        </div>
      </section>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}

import { ArrowLeft } from "lucide-react";
import {LinkWithLoading} from "@/shared/ui/LinkWithLoading";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      
      {/* Decorative floating circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-20 animate-bounce [animation-duration:6s]"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-16 -bottom-16 h-96 w-96 rounded-full opacity-15 animate-bounce [animation-duration:8s] [animation-direction:reverse]"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/4 right-1/4 h-48 w-48 rounded-full opacity-10 animate-bounce [animation-duration:7s]"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 text-center animate-fade-in">
        
        {/* 404 */}
        <h1
          className="select-none p-5 m-5 text-[5rem] leading-none font-black tracking-tighter sm:text-[14rem] animate-pulse [animation-duration:10s]"
          style={{
            background:
              "linear-gradient(135deg, var(--primary) 0%, var(--muted-foreground) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </h1>

        {/* Message */}
        <div className="animate-fade-in delay-200">
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Page Not Found
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sorry, the page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-10 animate-fade-in delay-500">
          <LinkWithLoading
            href="/"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: "var(--primary)" }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            <ArrowLeft className="relative h-5 w-5 text-white" />

            <span className="relative">Back to Home</span>
          </LinkWithLoading>
        </div>

        {/* Bottom dots */}
        <div className="mt-16 flex items-center justify-center gap-1.5">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="inline-block h-1.5 w-1.5 rounded-full animate-bounce"
              style={{
                backgroundColor: "var(--muted-foreground)",
                opacity: 0.3 + i * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
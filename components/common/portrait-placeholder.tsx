/**
 * Portrait Placeholder Component
 * 
 * Replace this with your actual portrait image:
 * 
 * import Image from "next/image";
 * 
 * <Image
 *   src="/portrait.jpg"
 *   alt="Your Name"
 *   fill
 *   className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
 *   priority
 * />
 */

export function PortraitPlaceholder() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900 flex items-center justify-center relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>
      
      {/* Icon/Text */}
      <div className="relative z-10 text-center space-y-4">
        <div className="w-24 h-24 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-white/20"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <div className="space-y-1">
          <p className="text-white/20 text-sm font-medium">Add Your Portrait</p>
          <p className="text-white/10 text-xs">Place image in /public/portrait.jpg</p>
        </div>
      </div>
    </div>
  );
}

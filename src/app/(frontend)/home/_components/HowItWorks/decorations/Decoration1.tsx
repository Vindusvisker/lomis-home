export default function Decoration1() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Pill 1 - top right */}
      <div className="absolute top-32 right-8 lg:right-12 bg-gradient-to-r from-blue-400 to-cyan-400 text-white px-6 py-3 rounded-full shadow-lg text-sm lg:text-base font-semibold flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Raskt oppsett
      </div>

      {/* Pill 2 - middle left */}
      <div className="absolute top-64 left-8 lg:left-12 bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-3 rounded-full shadow-lg text-sm lg:text-base font-semibold flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        På 1 uke
      </div>
    </div>
  );
}

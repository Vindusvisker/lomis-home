export default function Decoration3() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Add custom decorations for step 3 */}
      <div className="absolute top-40 left-10 bg-gradient-to-r from-orange-400 to-red-400 text-white px-6 py-3 rounded-full shadow-lg text-sm lg:text-base font-semibold flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Super raskt
      </div>
    </div>
  );
}

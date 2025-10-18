export default function Decoration2() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Add custom decorations for step 2 */}
      <div className="absolute bottom-32 right-12 lg:right-16 bg-gradient-to-r from-green-400 to-emerald-400 text-white px-6 py-3 rounded-full shadow-lg text-sm lg:text-base font-semibold flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Gratis test
      </div>
    </div>
  );
}

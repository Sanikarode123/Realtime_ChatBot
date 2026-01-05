export default function Header() {
  return (
    <div className="h-20 bg-blue-900 relative">
      {/* White input bar */}
      <div className="absolute left-6 top-5 h-10 w-2/3 bg-white rounded-md shadow"></div>

      {/* Slanted edge */}
      <div className="absolute right-0 top-0 h-full w-32 bg-blue-900 skew-x-[-20deg] origin-top-right"></div>
    </div>
  );
}

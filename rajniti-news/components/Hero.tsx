export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
      <div className="container-custom py-16">
        <div className="max-w-4xl">
          <div className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            BREAKING NEWS
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Parliament Session: Major Policy Reforms Announced
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Government unveils comprehensive reform package addressing key economic and social issues in historic parliamentary session.
          </p>
          <div className="flex items-center space-x-4 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded">National</span>
            <span>2 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

function HeroSection() {
  return (
    <div className="h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center
    relative overflow-hidden mx-auto py-10 md:py-0 bg-black text-white">

      <div className="p-4 relative z-10 w-full text-center max-w-4xl mx-auto">
        {/* HEADING with gradient */}
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-b from-white to-gray-500 text-transparent bg-clip-text">
          Welcome To HJ Infotech 
        </h1>

        {/* Paragraph */}
        <p className="mt-4 text-base md:text-lg text-gray-300">
          Dive into our comprehensive developer courses and transform your coding journey today.
          Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.
        </p>

        {/* Button */}
        <div className="mt-6">
          <Link href="/courses" className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition">
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;

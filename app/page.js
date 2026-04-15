export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      
      <h1 className="text-5xl font-bold mb-6">
        The Corporate Ghost 👻
      </h1>

      <p className="text-lg text-gray-300 mb-8 text-center max-w-xl">
        Stop applying into the void. Discover which companies actually respond to job applications.
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-xl mb-12">
        Join the Waitlist
      </button>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl">
        <div className="bg-gray-800 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold mb-2">👻 Ghost Rate</h3>
          <p className="text-gray-400">
            See which companies ignore applicants and which actually reply.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold mb-2">📊 Real Data</h3>
          <p className="text-gray-400">
            Crowdsourced insights from real applicants.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold mb-2">⚡ Apply Smarter</h3>
          <p className="text-gray-400">
            Focus on companies that respect your time.
          </p>
        </div>
      </div>

    </div>
  );
}
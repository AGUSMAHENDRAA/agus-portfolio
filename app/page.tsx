export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-bold mb-4">Agus Mahendra</h1>
        <p className="text-xl mb-8">Welcome to my portfolio</p>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">About Me</h2>
          <p className="text-gray-700">
            This is my personal portfolio website built with Next.js and deployed on Vercel.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Features</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Built with Next.js 14 App Router</li>
            <li>TypeScript support</li>
            <li>Vercel Web Analytics integrated</li>
            <li>Optimized for performance</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

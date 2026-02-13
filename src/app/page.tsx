export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Agus Mahendra</h1>
            <div className="flex gap-6">
              <a href="#about" className="hover:text-gray-600 dark:hover:text-gray-400">About</a>
              <a href="#projects" className="hover:text-gray-600 dark:hover:text-gray-400">Projects</a>
              <a href="#contact" className="hover:text-gray-600 dark:hover:text-gray-400">Contact</a>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-6">
              Hi, I&apos;m Agus Mahendra
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              A passionate developer building amazing web experiences.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="#projects"
                className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="container mx-auto px-4 py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              I&apos;m a full-stack developer with a passion for creating beautiful and functional web applications.
              I love working with modern technologies and constantly learning new things.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open source,
              or sharing knowledge with the developer community.
            </p>
          </div>
        </section>

        <section id="projects" className="container mx-auto px-4 py-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold mb-2">Project {i}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    A description of this amazing project and what it accomplishes.
                  </p>
                  <a
                    href="#"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="container mx-auto px-4 py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              I&apos;m always open to discussing new projects and opportunities.
            </p>
            <a
              href="mailto:hello@example.com"
              className="inline-block px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Send Me an Email
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-400">
          <p>© {new Date().getFullYear()} Agus Mahendra. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

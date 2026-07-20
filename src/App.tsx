import './App.css'

const REPO_URL = 'https://github.com/CPorat/saas-foundation'

function App() {
  return (
    <main className="app">
      <span className="badge">Milestone 1 · Foundation</span>
      <h1>Hello, world 👋</h1>
      <p className="lede">
        This page is served from the foundation repo through CI to a live URL.
        If you can read it, the whole path works: <code>repo → CI → deploy → live</code>.
      </p>
      <p className="meta">
        Stack: Vite + React + TypeScript · Deployed via GitHub Actions to GitHub Pages
      </p>
      <p className="meta" data-marker="redeploy-proof-e355ec4">Build marker: redeploy-proof-e355ec4</p>
      <a className="cta" href={REPO_URL} target="_blank" rel="noreferrer">
        View the repository →
      </a>
    </main>
  )
}

export default App

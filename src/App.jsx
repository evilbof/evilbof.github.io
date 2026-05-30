import { useEffect, useState } from 'react'
import ClickSpark from './components/ClickSpark'
import Navbar from './components/Navbar'
import MobileNav from './components/MobileNav'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import { useScrollSpy, useScrolledNav } from './hooks/useScrollSpy'
import { navLinks, siteConfig } from './data/content'

const sectionIds = navLinks.map((link) => link.id)

function App() {
  const activeId = useScrollSpy(sectionIds)
  const scrolled = useScrolledNav()
  const [isDark, setIsDark] = useState(true)
  const [toastVisible, setToastVisible] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && sectionIds.includes(hash)) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [])

  const handleDownloadResume = () => {
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)

    const link = document.createElement('a')
    link.href = '#'
    link.download = siteConfig.resumeFileName
    link.click()
  }

  return (
    <ClickSpark
      sparkColor="#ffffff"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="min-h-screen flex flex-col relative overflow-x-hidden">
        <Navbar
          activeId={activeId}
          scrolled={scrolled}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onDownloadResume={handleDownloadResume}
        />
        <MobileNav activeId={activeId} />

        <main className="flex-grow">
          <Hero onDownloadResume={handleDownloadResume} />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
        <Toast message="简历已发送至您的邮箱" visible={toastVisible} />
      </div>
    </ClickSpark>
  )
}

export default App

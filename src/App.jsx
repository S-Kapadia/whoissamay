import { useEffect, useRef, useState } from 'react'
import Landscape from './components/Landscape'
import TabBar from './components/TabBar'
import ResumeCorner from './components/ResumeCorner'
import ProfileSection from './components/ProfileSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'

const TABS = [
  { id: 'profile', label: 'Profile', Component: ProfileSection },
  { id: 'experience', label: 'Experience', Component: ExperienceSection },
  { id: 'projects', label: 'Projects', Component: ProjectsSection },
  { id: 'skills', label: 'Skills', Component: SkillsSection },
]
const TAB_IDS = TABS.map((tab) => tab.id)

function getTabFromHash() {
  const id = window.location.hash.replace('#', '')
  return TAB_IDS.includes(id) ? id : 'profile'
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  )

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)')
    const onChange = (event) => setIsDesktop(event.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export default function App() {
  const [activeTab, setActiveTabState] = useState(getTabFromHash)
  const isDesktop = useIsDesktop()
  const tabRefs = useRef({})

  useEffect(() => {
    const onHashChange = () => setActiveTabState(getTabFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const goToTab = (id, { focus = false } = {}) => {
    setActiveTabState((current) => {
      if (current === id) return current
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`)
      }
      return id
    })
    if (focus) tabRefs.current[id]?.focus()
  }

  useEffect(() => {
    if (!isDesktop) return undefined

    const onKeyDown = (event) => {
      const index = TAB_IDS.indexOf(activeTab)
      if (event.key === 'ArrowRight' || event.key === 'e' || event.key === 'E') {
        goToTab(TAB_IDS[(index + 1) % TAB_IDS.length], { focus: true })
      } else if (event.key === 'ArrowLeft' || event.key === 'q' || event.key === 'Q') {
        goToTab(TAB_IDS[(index - 1 + TAB_IDS.length) % TAB_IDS.length], { focus: true })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeTab, isDesktop])

  if (!isDesktop) {
    return (
      <div className="text-scrim relative min-h-screen px-5 pb-24 pt-20">
        <Landscape />
        <ResumeCorner />
        <div className="mx-auto flex max-w-xl flex-col gap-20">
          {TABS.map(({ id, label, Component }) => (
            <section key={id} id={id} aria-label={label} className="flex flex-col">
              <Component isDesktop={false} />
            </section>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="text-scrim relative flex h-screen flex-col overflow-hidden">
      <Landscape />
      <ResumeCorner />
      <TabBar tabs={TABS} activeTab={activeTab} onSelect={goToTab} tabRefs={tabRefs} />
      <main className="flex-1 overflow-y-auto px-12 pb-10 pt-14 sm:px-16">
        {TABS.map(({ id, Component }) => (
          <div
            key={id}
            role="tabpanel"
            id={`panel-${id}`}
            aria-labelledby={`tab-${id}`}
            hidden={activeTab !== id}
            className="max-w-4xl"
          >
            {activeTab === id && (
              <div className="enter-anim">
                <Component isDesktop />
              </div>
            )}
          </div>
        ))}
      </main>
    </div>
  )
}

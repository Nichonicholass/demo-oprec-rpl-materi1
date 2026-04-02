import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import SandboxButtonPage from './pages/SandboxButtonPage.jsx'
import SandboxColorPage from './pages/SandboxColorPage.jsx'
import SandboxHooksPage from './pages/SandboxHooksPage.jsx'
import SandboxLayoutPage from './pages/SandboxLayoutPage.jsx'
import SandboxPage from './pages/SandboxPage.jsx'
import ChallengeInfoBoxPage from './pages/challenges/ChallengeInfoBoxPage.jsx'
import ChallengeFetchingUsersPage from './pages/challenges/ChallengeFetchingUsersPage.jsx'
import ChallengeMiniProductivityTimerPage from './pages/challenges/ChallengeMiniProductivityTimerPage.jsx'
import ChallengeSmartButtonPage from './pages/challenges/ChallengeSmartButtonPage.jsx'
import SandboxChallengePage from './pages/challenges/SandboxChallengePage.jsx'
import FetchingAxiosPage from './pages/fetching/FetchingAxiosPage.jsx'
import FetchingNativePage from './pages/fetching/FetchingNativePage.jsx'
import SandboxFetchingPage from './pages/fetching/SandboxFetchingPage.jsx'
import HooksEffectDependencyPage from './pages/hooks/HooksEffectDependencyPage.jsx'
import HooksEffectMountPage from './pages/hooks/HooksEffectMountPage.jsx'
import HooksInputStatePage from './pages/hooks/HooksInputStatePage.jsx'
import HooksLikeTogglePage from './pages/hooks/HooksLikeTogglePage.jsx'
import HooksLocalStoragePage from './pages/hooks/HooksLocalStoragePage.jsx'
import HooksRefFocusPage from './pages/hooks/HooksRefFocusPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/sandbox" element={<SandboxPage />} />
        <Route path="/sandbox/button" element={<SandboxButtonPage />} />
        <Route path="/challenge/components" element={<SandboxChallengePage />} />
        <Route
          path="/challenge/components/smart-button"
          element={<ChallengeSmartButtonPage />}
        />
        <Route
          path="/challenge/components/info-box"
          element={<ChallengeInfoBoxPage />}
        />
        <Route
          path="/challenge/components/fetching-users"
          element={<ChallengeFetchingUsersPage />}
        />
        <Route
          path="/challenge/components/mini-productivity-timer"
          element={<ChallengeMiniProductivityTimerPage />}
        />
        <Route path="/sandbox/fetching" element={<SandboxFetchingPage />} />
        <Route path="/sandbox/fetching/fetch-api" element={<FetchingNativePage />} />
        <Route path="/sandbox/fetching/axios" element={<FetchingAxiosPage />} />
        <Route path="/sandbox/hooks" element={<SandboxHooksPage />} />
        <Route path="/sandbox/hooks/input-state" element={<HooksInputStatePage />} />
        <Route path="/sandbox/hooks/like-toggle" element={<HooksLikeTogglePage />} />
        <Route path="/sandbox/hooks/effect-mount" element={<HooksEffectMountPage />} />
        <Route
          path="/sandbox/hooks/effect-dependency"
          element={<HooksEffectDependencyPage />}
        />
        <Route path="/sandbox/hooks/ref-focus" element={<HooksRefFocusPage />} />
        <Route
          path="/sandbox/hooks/local-storage"
          element={<HooksLocalStoragePage />}
        />
        <Route path="/sandbox/layout" element={<SandboxLayoutPage />} />
        <Route path="/sandbox/color" element={<SandboxColorPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

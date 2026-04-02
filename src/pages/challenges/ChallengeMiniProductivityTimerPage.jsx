import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds)
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function ChallengeMiniProductivityTimerPage() {
  const [inputMinutes, setInputMinutes] = useState('25')
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return undefined

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }

        return prev - 1
      })
    }, 1000)

    return () => {
      clearInterval(intervalId)
    }
  }, [isRunning])

  const timerLabel = useMemo(() => formatTime(secondsLeft), [secondsLeft])

  function applyInputMinutes() {
    const parsedMinutes = Number(inputMinutes)

    if (!Number.isFinite(parsedMinutes) || parsedMinutes <= 0) {
      return
    }

    const roundedMinutes = Math.floor(parsedMinutes)
    setIsRunning(false)
    setSecondsLeft(roundedMinutes * 60)
  }

  function handleStart() {
    if (secondsLeft > 0) {
      setIsRunning(true)
    }
  }

  function handlePause() {
    setIsRunning(false)
  }

  function handleReset() {
    setIsRunning(false)
    setSecondsLeft(25 * 60)
    setInputMinutes('25')
  }

  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Challenge / Mini Productivity Timer
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Hooks Challenge: Mini Productivity Timer
          </h1>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Bikin timer pomodoro sederhana dengan start, pause, reset, dan input menit.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Target: memahami useState, useEffect, dan cleanup interval.
          </p>

          <div className="mt-4">
            <Link
              to="/challenge/components"
              className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Back to Challenge
            </Link>
          </div>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label htmlFor="timer-minutes" className="mb-2 block text-sm font-medium text-slate-700">
                Durasi (menit)
              </label>
              <input
                id="timer-minutes"
                type="number"
                min="1"
                step="1"
                value={inputMinutes}
                onChange={(event) => setInputMinutes(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-sky-300 transition focus:border-sky-500 focus:ring"
                placeholder="Masukkan menit"
              />
            </div>

            <button
              type="button"
              onClick={applyInputMinutes}
              className="inline-flex rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
            >
              Apply Minutes
            </button>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-center text-white">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Time Left</p>
            <p className="mt-3 text-5xl font-bold tracking-wider">{timerLabel}</p>
            {secondsLeft === 0 && (
              <p className="mt-3 text-sm font-semibold text-emerald-300">Sesi selesai, waktunya break.</p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStart}
              disabled={isRunning || secondsLeft === 0}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Start
            </button>
            <button
              type="button"
              onClick={handlePause}
              disabled={!isRunning}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Pause
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Reset
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

import React, { useEffect, useMemo, useState } from 'react'
import MapView, { getPharmacyUrl } from '../components/MapView'
import dustData from '../assets/dust.json'
import { useLocation } from 'react-router-dom'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { isSameSpot } from '../hooks/useFavorites'

const getPm10Badge = (v) => {
  if (v <= 30) return { label: '좋음', cls: 'bg-sky-50 text-sky-700' }
  if (v <= 80) return { label: '보통', cls: 'bg-emerald-50 text-emerald-700' }
  if (v <= 150) return { label: '나쁨', cls: 'bg-amber-50 text-amber-700' }
  return { label: '매우나쁨', cls: 'bg-rose-50 text-rose-700' }
}

const getPm25Badge = (v) => {
  if (v <= 15) return { label: '좋음', cls: 'bg-sky-50 text-sky-700' }
  if (v <= 35) return { label: '보통', cls: 'bg-emerald-50 text-emerald-700' }
  if (v <= 75) return { label: '나쁨', cls: 'bg-amber-50 text-amber-700' }
  return { label: '매우나쁨', cls: 'bg-rose-50 text-rose-700' }
}

const MapPage = () => {
  const [input, setInput] = useState('')
  const [q, setQ] = useState('')
  const [selectedSpot, setSelectedSpot] = useState(null)

  const { state } = useLocation()
  const { toggle, isFavorite } = useFavoritesContext()

  useEffect(() => {
    if (state?.selectedSpot) {
      setSelectedSpot(state.selectedSpot)
    }
  }, [state?.selectedSpot])

  const filtered = useMemo(() => {
    const keyword = q.trim()
    if (!keyword) return dustData.slice(0, 50)

    return dustData
      .filter((x) =>
        (x.name + ' ' + x.detail)
          .toLowerCase()
          .includes(keyword.toLowerCase())
      )
      .slice(0, 50)
  }, [q])

  const spotsToShow = useMemo(() => {
    if (!selectedSpot) return filtered
    if (filtered.some((f) => isSameSpot(f, selectedSpot))) {
      return filtered
    }
    return [selectedSpot, ...filtered]
  }, [filtered, selectedSpot])

  const onClickSearch = () => {
    setQ(input)
    setInput('')
  }

  return (
    <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
      <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-100 px-5 py-3'>
          <h1 className='text-base font-bold'>Map</h1>
          <p className='text-xs text-slate-500'>마커나 측정소 목록을 누르면 미세먼지 수치를 보여줘요</p>
        </div>
        <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
          <MapView selectedSpot={selectedSpot} spots={spotsToShow} />
        </div>
      </section>

      <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
        <div className='px-5 pt-4'>
          <h2 className='text-base font-bold'>미세먼지 측정소</h2>
          <p className='mt-1 text-xs text-slate-500'>
            전체 {dustData.length.toLocaleString()}곳 중{' '}
            <b className='text-blue-600'>{filtered.length}</b>곳 표시
          </p>
        </div>
        <div className='flex gap-2 border-b border-slate-100 px-5 py-3'>
          <input
            type="text"
            value={input}
            onKeyDown={(e) => e.key === 'Enter' && onClickSearch()}
            onChange={(e) => {
              setInput(e.target.value)
              setQ(e.target.value)
            }}
            placeholder='측정소명이나 주소를 검색하세요'
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />
          <button
            className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            onClick={onClickSearch}
          >
            검색
          </button>
        </div>
        <ul className="max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none">
          {filtered.map((item, idx) => {
            const pm10 = getPm10Badge(item.pm10)
            const pm25 = getPm25Badge(item.pm25)
            return (
              <li
                onClick={() => setSelectedSpot(item)}
                key={idx}
                className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-3 transition ${
                  selectedSpot?.name === item.name
                    ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className='min-w-0 flex-1'>
                  <div className='truncate text-sm font-semibold'>
                    {item.name} 측정소
                  </div>
                  <div className='mt-0.5 truncate text-xs text-slate-500'>
                    {item.detail}
                  </div>
                  <div className='mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-medium'>
                    <span className={`rounded-md px-1.5 py-0.5 ${pm10.cls}`}>
                      PM10 {item.pm10} ({pm10.label})
                    </span>
                    <span className={`rounded-md px-1.5 py-0.5 ${pm25.cls}`}>
                      PM2.5 {item.pm25} ({pm25.label})
                    </span>
                  </div>
                  <a
                    href={getPharmacyUrl(item)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900"
                  >
                    주변 약국
                  </a>
                </div>
                <span
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(item)
                  }}
                  className={`flex h-8 w-8 shrink-0 cursor-pointer select-none items-center justify-center rounded-full text-lg transition hover:bg-rose-50 ${
                    isFavorite(item) ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'
                  }`}
                  role="button"
                  aria-label={isFavorite(item) ? '즐겨찾기 해제' : '즐겨찾기 추가'}
                >
                  {isFavorite(item) ? '❤' : '♡'}
                </span>
              </li>
            )
          })}
        </ul>
      </aside>
    </div>
  )
}

export default MapPage

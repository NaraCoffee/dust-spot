import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'

const FavoritesPage = () => {
  const { favorites, remove } = useFavoritesContext()

  return (
    <div className='mx-auto max-w-3xl'>
      <h1 className='text-xl font-bold'>Favorites</h1>
      <p className='mt-1 text-sm text-slate-500'>총 {favorites.length}개의 즐겨찾기 측정소</p>

      <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
        {favorites.map((f, i) => (
          <li key={i} className='flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'>
            <div className='min-w-0'>
              <div className='truncate text-sm font-bold text-slate-900'>
                {f.name} 측정소
              </div>
              <p className='mt-1 truncate text-xs text-slate-500'>
                {f.detail}
              </p>
              <div className='mt-2 flex flex-wrap gap-1.5 text-[11px] font-medium'>
                <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-700'>
                  PM10 {f.pm10}㎍/㎥
                </span>
                <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-700'>
                  PM2.5 {f.pm25}㎍/㎥
                </span>
              </div>
            </div>
            <div className='mt-4 flex items-center gap-2'>
              <Link
                to="/map"
                state={{ selectedSpot: f }}
                className='flex-1 rounded-xl bg-slate-100 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-200'
              >
                지도에서 보기
              </Link>
              <button
                onClick={() => remove(f)}
                className='rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600'
              >
                즐겨찾기 제거
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FavoritesPage

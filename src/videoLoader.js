// 오프닝 영상을 통째로 받아 둡니다. 받은 만큼이 로딩 진행률이 되고,
// 다 받은 뒤에는 앞뒤로 시점을 옮겨도 다시 받지 않아 끊기지 않습니다.
import { media, MOBILE_QUERY } from './lib.js'

let state = null

export function getVideoSource() {
  const mobile = window.matchMedia(MOBILE_QUERY).matches
  return {
    src: media(mobile ? 'opening-mobile.mp4' : 'opening-desktop.mp4'),
    poster: media(mobile ? 'opening-poster-mobile.jpg' : 'opening-poster-desktop.jpg'),
  }
}

export function loadVideo() {
  if (state) return state
  const listeners = new Set()
  let progress = 0
  const { src } = getVideoSource()

  const promise = (async () => {
    try {
      const res = await fetch(src)
      if (!res.ok || !res.body) throw new Error('fetch')
      const total = Number(res.headers.get('content-length')) || 0
      const reader = res.body.getReader()
      const chunks = []
      let got = 0
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
        got += value.length
        if (total) {
          progress = Math.min(got / total, 0.99)
          listeners.forEach((fn) => fn(progress))
        }
      }
      const url = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }))
      progress = 1
      listeners.forEach((fn) => fn(1))
      return url
    } catch {
      // 받지 못하면 원래 주소로 재생합니다.
      progress = 1
      listeners.forEach((fn) => fn(1))
      return src
    }
  })()

  state = {
    promise,
    get progress() {
      return progress
    },
    subscribe(fn) {
      listeners.add(fn)
      fn(progress)
      return () => listeners.delete(fn)
    },
  }
  return state
}

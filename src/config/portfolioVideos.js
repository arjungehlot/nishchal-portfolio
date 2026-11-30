// ─────────────────────────────────────────────────────────────
// ONLY FILE YOU NEED TO EDIT TO CHANGE VIDEOS.
// Add a line to `shorts` or `longs` and paste the URL.
//  • cloudinary(url) → any Cloudinary .mp4 link (thumbnail is auto-made)
//  • youtube(id)     → YouTube video id (aioMcgLrncc from youtu.be/aioMcgLrncc)
//  • mp4(url, thumb) → any other direct MP4 link
// Shorts are always shown vertical (9:16), Long videos horizontal (16:9).
// The landing page shows only the first few of each (see LANDING_COUNT);
// the /work page shows all.
// ─────────────────────────────────────────────────────────────

const cloudinary = (url) => ({
  type: 'video',
  src: url.replace('/upload/', '/upload/q_auto/'),
  thumbnail: url.replace('/upload/', '/upload/so_0,w_800,f_jpg/').replace(/\.\w+$/, '.jpg'),
})
const youtube = (id) => ({
  type: 'youtube',
  id,
  embed: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
  thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
})
const mp4 = (src, thumbnail = '') => ({ type: 'video', src, thumbnail })

// ── SHORTS / REELS ───────────────────────────────────────────
const shorts = [
  ['Short 01', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022438/6.mp4')],
  ['Short 02', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022436/9.mp4')],
  ['Short 03', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022435/8.mp4')],
  ['Short 04', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022434/3.mp4')],
  ['Short 05', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022434/2.mp4')],
  ['Short 06', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022433/20.mp4')],
  ['Short 07', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022433/17.mp4')],
  ['Short 08', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022432/16.mp4')],
  ['Short 09', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022430/1.mp4')],
  ['Short 10', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022429/14.mp4')],
  ['Short 11', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022428/10.mp4')],
  ['Short 12', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782800409/10_k2prtb.mp4')],
]

// ── LONG FORM ────────────────────────────────────────────────
const longs = [
  ['Long Form 01', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022433/19.mp4')],
  ['Long Form 02', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022433/18.mp4')],
  ['Long Form 03', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022432/15.mp4')],
  ['Long Form 04', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022429/13.mp4')],
  ['Long Form 05', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022428/11.mp4')],
  ['Long Form 06', cloudinary('https://res.cloudinary.com/mvsg2sbz/video/upload/v1796022428/12.mp4')],
  ['Long Form 07', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782897011/long_1_hqy73e.mp4')],
  ['Long Form 08', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782897013/long_3_bzuugt.mp4')],
  ['YouTube Long Form', youtube('aioMcgLrncc')],
]

const make = (list, form, orientation, offset) =>
  list.map(([title, media], i) => ({
    id: offset + i + 1,
    title,
    form,
    category: form === 'short' ? 'Short Form' : 'Long Form',
    orientation: media.orientation || orientation,
    ...media,
  }))

export const shortVideos = make(shorts, 'short', 'vertical', 0)
export const longVideos = make(longs, 'long', 'horizontal', 100)
export const portfolioVideos = [...shortVideos, ...longVideos]

// How many of each to show on the landing page before the "View More" button
export const LANDING_COUNT = { shorts: 5, longs: 3 }

export const beforeAfter = { raw: '', final: '' }

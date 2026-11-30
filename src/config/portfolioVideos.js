// ─────────────────────────────────────────────────────────────
// ONLY FILE YOU NEED TO EDIT TO CHANGE VIDEOS.
// Add a line in the right list below and paste the URL. That's it.
//  • cloudinary(url)  → any Cloudinary .mp4 link (thumbnail is auto-made)
//  • youtube(id)      → YouTube video id (aioMcgLrncc from youtu.be/aioMcgLrncc)
//  • mp4(url, thumb)  → any other direct MP4 link
// ─────────────────────────────────────────────────────────────

const cloudinary = (url) => ({
  type: 'video',
  src: url.replace('/upload/', '/upload/q_auto/'),
  thumbnail: url.replace('/upload/', '/upload/so_0,w_800,f_jpg/').replace(/\.\w+$/, '.jpg'),
})
const youtube = (id) => ({
  type: 'youtube',
  orientation: 'horizontal',
  id,
  embed: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
  thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
})
// Google Drive file (file must be shared "Anyone with the link"). Paste only the FILE ID.
const drive = (id) => ({
  type: 'video',
  src: `https://drive.usercontent.google.com/download?id=${id}&export=download`,
  thumbnail: `https://lh3.googleusercontent.com/d/${id}=w800`,
})
const mp4 = (src, thumbnail = '') => ({ type: 'video', src, thumbnail })

// ── SHORT FORM (reels / shorts) ──────────────────────────────
const shorts = [
  ['Short Edit 01', 'Short Form', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782800409/10_k2prtb.mp4')],
  // ['Short Edit 02', 'Short Form', cloudinary('PASTE_URL')],
]

// ── LONG FORM ────────────────────────────────────────────────
const longs = [
  ['Long Form Edit 01', 'Long Form', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782897011/long_1_hqy73e.mp4')],
  ['Long Form Edit 02', 'Long Form', cloudinary('https://res.cloudinary.com/dnkycods9/video/upload/v1782897013/long_3_bzuugt.mp4')],
  ['YouTube Long Form', 'Long Form', youtube('aioMcgLrncc')],
]

// ── YOUR GOOGLE DRIVE FOLDER VIDEOS (1.mp4 – 20.mp4) ─────────
// Titles/categories are placeholders — edit as needed. Orientation is auto-detected.
const driveIds = [
  '1hIHEQa2SpUNqJ_yajPSNDHykUaJlRt4a','1D2itCmixL-0RQ3hgzALKiLmL84n319ux','1dIbyMre5PvCP-iLI4xN3OY2k8txxue2I','11FrD0Cu7nTqk-ZQ-9xjRR7EoXtggsLXB',
  '1qvPk4_ebnD9hUROwGzcciNx7VW5F-2FK','12aYFBVbmRqanX94rDzVh9wAbxATK0L88','15tWfQZ_fuqotb3OFT4Ipv-vfcGLNfaNM','1g3c8rE3qUkr3P22W0DnHb05yIJEjmyIA',
  '1emPcCthSZyV_gjSvclIoLWzVHwR7h_Bb','1geE2mJrCdmd8tDFUSdxaRVU6tJyezG5W','1slSOBOkPUs3p5nWaTsimwrW6rvi-s4gq','1fRFt8ZD-l_Su9Kmg-YQUxqaMlLKqM1xJ',
  '1xAxpwTnVj4j0C3vLEtgU0IT7-MUo9fY4','1qeXXQzjhGCAtRaVmAFfPLBXtA7g9lL25','1ut_mjjN4Sr9FSKoULf1SxM9lQs6SUiYs','13FdgFFwTFkrhLfn7G4rU52ouzFiK5SSI',
  '1UR2Zi2oI_gMxSmIR7VHspMDFAz_Mt2HK','1_rfea4BTGXt3otTy-fsQaZJPePCBhdzi','1f_sBUmhlVIhlrXB0yTSNBulv7DrbSg2w','12Ldk1vzW5K4kL9A8tS-rWSqf6SyMsirB',
]
const driveCats = ['Short Form','Short Form','Motion Graphics','Promotional','Social Media','Short Form','Motion Graphics','Promotional','Short Form','Social Media','Long Form','Short Form','Motion Graphics','Promotional','Social Media','Short Form','Long Form','Motion Graphics','Promotional','Social Media']
const fromDrive = driveIds.map((id, i) => [`Project ${String(i + 1).padStart(2, '0')}`, driveCats[i], drive(id)])

// Other categories (Motion Graphics, Graphic Design, Promotional, Social Media):
const others = [
  // ['Title', 'Motion Graphics', cloudinary('PASTE_URL')],
]

export const portfolioVideos = [...shorts, ...longs, ...fromDrive, ...others].map(([title, category, media], i) => ({
  id: i + 1,
  title,
  category,
  form: category === 'Long Form' ? 'long' : 'short',
  description: 'Edited for pacing, retention and visual impact.',
  duration: '',
  ...media,
}))

// Hero marquee (repeats automatically if there are few videos)
export const marqueeVideos = portfolioVideos

export const featured = {
  index: 0,
  label: 'Featured Edit',
  kind: 'Short-form video editing',
  description:
    'Fast-paced editing, dynamic transitions, captions, sound design and color grading designed to maximize viewer retention.',
}

export const beforeAfter = { raw: '', final: '' }

export const categories = ['All', 'Short Form', 'Long Form', 'Motion Graphics', 'Graphic Design', 'Promotional', 'Social Media']

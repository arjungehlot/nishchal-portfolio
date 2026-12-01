// Categories shown as sub-sections. Give each account a matching `group`.
export const socialGroups = [
  { id: 'educational', title: 'Educational', sub: 'Learning and tech education pages' },
  { id: 'lifestyle', title: 'Blogging & Lifestyle', sub: 'Creator and personal-brand pages' },
  { id: 'art', title: 'Art & Craft', sub: 'Artist and creative pages' },
]

// Social media accounts managed by Nishchal. Add more objects to show more pages.
// Images live in /public/social/<name>/ (avatar + up to 6 post screenshots).
export const socialAccounts = [
  {
    platform: 'Instagram',
    group: 'educational',
    handle: 'leetcodeofficial',
    name: '',
    category: 'Education',
    url: 'https://www.instagram.com/leetcodeofficial/',
    avatar: '/social/leetcode/avatar.jpg',
    posts: [1, 2, 3, 4, 5, 6].map((n) => `/social/leetcode/post-${n}.jpg`),
    // numbers as seen on the profile — update whenever you like
    stats: [
      { value: '87', label: 'Posts' },
      { value: '54.7K', label: 'Followers' },
      { value: '244', label: 'Following' },
    ],
    statsAsOf: 'Dec 2026',
    role: 'Social Media Manager',
    points: [
      'Manage the page end to end',
      'Plan and publish product and brand posts',
      'Decide the content direction and posting flow',
    ],
  },
  {
    platform: 'Instagram',
    group: 'lifestyle',
    handle: 'sahilrana',
    name: 'sahil rana | As Gaming',
    category: 'Personal blog',
    url: 'https://www.instagram.com/sahilrana/',
    avatar: '/social/sahilrana/avatar.jpg',
    posts: [1, 2, 3].map((n) => `/social/sahilrana/post-${n}.jpg`),
    stats: [
      { value: '500', label: 'Posts' },
      { value: '3.4M', label: 'Followers' },
      { value: '481', label: 'Following' },
    ],
    statsAsOf: 'Dec 2026',
    role: 'Social Media Manager',
    points: ['Managed the social media for this creator account'],
  },
  {
    platform: 'Instagram',
    group: 'art',
    handle: 'itz_rit2',
    name: 'Itz_rit2',
    category: 'Artist',
    url: 'https://www.instagram.com/itz_rit2/',
    avatar: '/social/itz_rit2/avatar.jpg',
    posts: [1, 2, 3].map((n) => `/social/itz_rit2/post-${n}.jpg`),
    stats: [
      { value: '314', label: 'Posts' },
      { value: '34.5K', label: 'Followers' },
      { value: '503', label: 'Following' },
    ],
    statsAsOf: 'Dec 2026',
    role: 'Social Media Manager',
    points: ['Managed the social media for this art and craft page'],
  },
]

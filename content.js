// Edit the text and photos for everything on the site here.
// To add a photo: drop the file into the public/images folder and use the same file name below
// (for example "images/crew-it-1.jpg").

export const issueLabel = 'Autumn Issue 2026'

// The people behind the magazine. Replace "Student Name" and the image
// file names with the real ones as soon as you have them.
export const teams = [
  {
    id: 'editorial',
    name: 'Editorial Team',
    summary: 'Plans each issue, edits every story, and decides what goes to print.',
    members: [
      {
        name: 'Student Name',
        role: 'Head of the Editorial Team',
        image: 'images/crew-editorial-1.jpg',
        bio: '',
      },
    ],
  },
  {
    id: 'news',
    name: 'News Crew',
    summary: 'Reports on school news, events, and the stories students want to hear first.',
    members: [
      {
        name: 'Student Name',
        role: 'Head of the News Crew',
        image: 'images/crew-news-1.jpg',
        bio: '',
      },
    ],
  },
  {
    id: 'media',
    name: 'Media Team',
    summary: 'Captures school life through photos, video, and design.',
    members: [
      {
        name: 'Student Name',
        role: 'Head of the Media Team',
        image: 'images/crew-media-1.jpg',
        bio: '',
      },
      {
        name: 'Student Name',
        role: 'Assistant Head of the Media Team',
        image: 'images/crew-media-2.jpg',
        bio: '',
      },
    ],
  },
  {
    id: 'it',
    name: 'IT Team',
    summary: 'Keeps the website, devices, and online tools running smoothly for everyone.',
    members: [
      {
        name: 'Student Name',
        role: 'IT Administrator',
        image: 'images/crew-it-1.jpg',
        bio: '',
      },
      {
        name: 'Student Name',
        role: 'IT Administrator',
        image: 'images/crew-it-2.jpg',
        bio: '',
      },
      {
        name: 'Student Name',
        role: 'IT Administrator',
        image: 'images/crew-it-3.jpg',
        bio: '',
      },
    ],
  },
]

// Stories shown in the Featured section. Add your new articles here.
// Each one: id, title, category, author, date, image, excerpt, body (paragraphs).
export const articles = []

// Story cards shown in the Student Achievements section.
export const achievements = []

// School events for the gallery. Drop photos into public/images and list them here.
export const galleryEvents = []

// Event cards for the Events section.
// "latest" cards open like articles; "upcoming" ones are simple list items.
export const events = {
  latest: [],
  upcoming: [],
}

export const entrancePhoto = ''

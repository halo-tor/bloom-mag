import './style.css'
import { articles, achievements, events, issueLabel } from './content.js'
import { el, createMedia, formatDate } from './ui.js'
import { setupEntrance } from './entrance.js'
import { setupGallery } from './gallery.js'
import { setupCrew } from './crew.js'

const dialog = document.querySelector('#article-dialog')

function openArticle(id, list) {
  const article = list.find((item) => item.id === id)
  if (!article) return

  document.querySelector('#article-content').replaceChildren(
    createMedia(article.image, article.title, 'media--article'),
    el('p', 'eyebrow', article.category),
    el('h2', 'article__title', article.title),
    el('p', 'article__meta', `By ${article.author} · ${formatDate(article.date)}`),
    ...article.body.map((paragraph) => el('p', 'article__text', paragraph)),
  )
  dialog.scrollTop = 0
  dialog.showModal()
}

function readMinutes(article) {
  const words = article.body.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

function createStoryCard(article, index, sourceList) {
  const card = el('article', 'card')
  card.style.animationDelay = `${index * 80}ms`

  const readButton = el('button', 'link-button', 'Read article')
  readButton.type = 'button'
  readButton.addEventListener('click', () => openArticle(article.id, sourceList))

  const body = el('div', 'card__body')
  body.append(
    el('p', 'card__meta', `${article.category} · ${article.author}`),
    el('h3', 'card__title', article.title),
    el('p', 'card__excerpt', article.excerpt),
    el('p', 'card__meta', `${readMinutes(article)} min read`),
    readButton,
  )
  card.append(createMedia(article.image, article.title, 'media--card'), body)
  return card
}

function renderFeatured() {
  const featured = articles.filter((article) => article.featured)
  const list = featured.length ? featured : articles
  document.querySelector('#grid').replaceChildren(
    ...list.map((article, index) => createStoryCard(article, index, articles)),
  )
}

function renderAchievements() {
  document.querySelector('#achievements-grid').replaceChildren(
    ...achievements.map((article, index) => createStoryCard(article, index, achievements)),
  )
}

function renderArticles() {
  document.querySelector('#articles-grid').replaceChildren(
    ...articles
      .filter((article) => !article.featured)
      .map((article, index) => createStoryCard(article, index, articles)),
  )
}

function renderLatestEvents() {
  document.querySelector('#latest-events-grid').replaceChildren(
    ...events.latest.map((article, index) => createStoryCard(article, index, events.latest)),
  )
}

function renderUpcomingEvents() {
  document.querySelector('#upcoming-list').replaceChildren(
    ...events.upcoming.map((item) => {
      const entry = el('li', 'upcoming-list__item')
      entry.append(
        el('strong', 'upcoming-list__title', item.title),
        el('p', 'upcoming-list__description', item.description),
      )
      return entry
    }),
  )
}

document.querySelector('#dialog-close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})

function updatePage() {
  const route = window.location.hash.replace('#', '') || 'top'
  const isGalleryRoute = route === 'gallery' || route.startsWith('gallery/')
  const pageSections = [...document.querySelectorAll('.page-section')]
  pageSections.forEach((section) => {
    section.hidden = section.id !== route && !(isGalleryRoute && section.id === 'gallery')
  })
  document.querySelector('#top-slideshow').hidden = route !== 'top'
}

window.addEventListener('hashchange', updatePage)
updatePage()
setupEntrance()
renderFeatured()
renderLatestEvents()
renderUpcomingEvents()
renderAchievements()
renderArticles()
setupCrew()
setupGallery()

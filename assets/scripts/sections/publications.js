// Search, type and year filters for the Publications list
// (layouts/partials/sections/publications.html).
document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('pub-list')
  if (!list) return

  const search = document.getElementById('pub-search')
  const year = document.getElementById('pub-year')
  const chips = document.querySelectorAll('.pub-chip')
  const count = document.getElementById('pub-count')
  const empty = document.getElementById('pub-empty')
  const items = list.querySelectorAll('.pub-item')
  const groups = list.querySelectorAll('.pub-year-group')
  let type = 'all'

  const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

  const apply = () => {
    const q = normalize(search.value.trim())
    const y = year.value
    let shown = 0
    items.forEach((el) => {
      const ok = (type === 'all' || el.dataset.type.split(' ').includes(type)) &&
        (y === 'all' || el.dataset.year === y) &&
        (q === '' || normalize(el.dataset.search).includes(q))
      el.hidden = !ok
      if (ok) shown++
    })
    groups.forEach((g) => { g.hidden = !g.querySelector('.pub-item:not([hidden])') })
    count.textContent = `${shown} ${shown === 1 ? count.dataset.labelOne : count.dataset.labelMany}`
    empty.hidden = shown !== 0
  }

  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((o) => o.classList.remove('active'))
    c.classList.add('active')
    type = c.dataset.type
    apply()
  }))
  search.addEventListener('input', apply)
  year.addEventListener('change', apply)
  apply()
})

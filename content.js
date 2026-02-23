function run() {
  hideMainPageShorts()
  hideMainPageShorts()
}

function hideMainPageShorts() {
  const shortsSectionsMainPage = document.querySelectorAll('ytd-rich-shelf-renderer[is-shorts]')
  shortsSectionsMainPage.forEach(section => {
    section.style.display = 'none'
  })
}

function hideSearchPageShorts() {
  const shortsSectionsSearchPage = document.querySelectorAll('grid-shelf-view-model')

  shortsSectionsSearchPage.forEach(section => {
    const titleElement = section.querySelector('h2')
    if (titleElement && titleElement.textContent.trim().toLowerCase() === 'shorts') {
      section.style.display = 'none'
    }
  })
}

run()

const observer = new MutationObserver(() => run())
observer.observe(document.documentElement, { childList: true, subtree: true })

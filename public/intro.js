// Show the intro animation once per visit, and skip it when the page was slow to
// arrive so nobody on a weak connection waits longer to see the content
try {
  if (sessionStorage.getItem('introSeen') || performance.now() > 1200) {
    document.documentElement.classList.add('skip-intro')
  }
  sessionStorage.setItem('introSeen', '1')
} catch {
  document.documentElement.classList.add('skip-intro')
}

// Sets light or dark mode before the page paints, so the wrong colors never flash.
// Uses the visitor's saved choice, otherwise their system setting (and follows it live).
{
  const system = matchMedia('(prefers-color-scheme: dark)')
  const saved = () => {
    try {
      return localStorage.getItem('theme')
    } catch {
      return null
    }
  }
  const apply = () => {
    const theme = saved()
    const dark = theme ? theme === 'dark' : system.matches
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b0b12' : '#f8f8fc')
  }
  apply()
  system.addEventListener('change', apply)
}

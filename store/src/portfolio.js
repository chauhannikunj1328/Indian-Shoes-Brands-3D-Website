// Portfolio view: open the site as https://www.theindianshoes.com/?portfolio to show the 3D store WITHOUT any contact details or
// offers (no WhatsApp, email, QR code, "Get a 3D store" button, For Brands / Pricing / Contact pages). For sharing the store as a
// portfolio piece, e.g. on Upwork, where contact details must not be shared before a contract.
// The normal address is unchanged. Once opened with ?portfolio, the view stays for the rest of that visit in the tab (also across
// page switches and reloads); ?portfolio=0 switches it back off.
const KEY = 'indianshoes-portfolio'

function detect() {
  if (typeof window === 'undefined') return false
  const q = new URLSearchParams(window.location.search)
  try {
    if (q.get('portfolio') === '0') {
      sessionStorage.removeItem(KEY)
      return false
    }
    if (q.has('portfolio')) {
      sessionStorage.setItem(KEY, '1')
      return true
    }
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return q.has('portfolio') && q.get('portfolio') !== '0'
  }
}

export const PORTFOLIO = detect()

// the pages that may be linked in the portfolio view (everything else carries contact details or the 3D-store offer)
export const PORTFOLIO_PAGES = ['/', '/brands']

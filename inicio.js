/* Links: index.html?marca=urban | index.html?marca=alliance (ou #urban / #alliance). Padrão: Alliance. */
const BRANDS={
  alliance:{nome:'Alliance',form:'https://docs.google.com/forms/d/e/1FAIpQLSfLtmt1QWk1L0o12rduvcJxYy7TVErjnkve3Xdz0-lT2fDABQ/viewform',
  },
  urban:{nome:'Urban',form:'https://docs.google.com/forms/d/e/1FAIpQLSfK8CzXwEu3NgFmDRN3NxCjpAz1hgmaxvjnW27APFZniKRyOQ/viewform',
  }
};
const pick=()=>{const h=location.hash.slice(1).toLowerCase(),q=(new URLSearchParams(location.search).get('marca')||'').toLowerCase();return BRANDS[h]?h:BRANDS[q]?q:'alliance'};
let BRAND=pick();
document.documentElement.dataset.brand=BRAND;

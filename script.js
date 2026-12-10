const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});

const quoteModal=document.querySelector('#quote-modal');
const quoteDialog=quoteModal?.querySelector('.quote-dialog');
if (quoteModal && quoteDialog) {
  let timer, previousFocus;
  const focusable=()=>[...quoteDialog.querySelectorAll('button:not([disabled]),a[href]')];
  const openQuote=()=>{
    clearTimeout(timer);
    if (!quoteModal.hidden) return;
    previousFocus=document.activeElement;
    quoteModal.hidden=false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(()=>{if (!quoteModal.hidden) quoteModal.classList.add('visible');});
    focusable()[0]?.focus();
  };
  const closeQuote=()=>{
    if (quoteModal.hidden) return;
    quoteModal.classList.remove('visible');
    quoteModal.hidden=true;
    document.body.classList.remove('modal-open');
    if (previousFocus && previousFocus!==document.body) previousFocus.focus({preventScroll:true});
  };
  document.querySelectorAll('[data-open-quote]').forEach(button=>button.addEventListener('click',openQuote));
  quoteModal.querySelectorAll('[data-close-quote]').forEach(button=>button.addEventListener('click',closeQuote));
  document.addEventListener('keydown',event=>{
    if (quoteModal.hidden) return;
    if (event.key==='Escape') { event.preventDefault(); closeQuote(); }
    if (event.key!=='Tab') return;
    const items=focusable(), first=items[0], last=items.at(-1);
    if (!first) return;
    if (!quoteDialog.contains(document.activeElement) || (event.shiftKey?document.activeElement===first:document.activeElement===last)) {
      event.preventDefault(); (event.shiftKey?last:first).focus();
    }
  });
  timer=setTimeout(openQuote,5000);
}

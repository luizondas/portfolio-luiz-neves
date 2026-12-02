(() => {
  const cursor = document.querySelector('.cursor');
  if (!cursor || !matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.body.classList.add('custom-cursor');
  window.addEventListener('mousemove', e => {cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.style.opacity='1';},{passive:true});
  window.addEventListener('mouseleave',()=>cursor.style.opacity='0');
})();

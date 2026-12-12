// Tutup menu HP setelah link diklik
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));

// Simulasi formulir kontak: pesan diteruskan ke WhatsApp
const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(form);
    const teks=`Halo Batik Laras Nusantara, saya ${d.get('nama')} (${d.get('email')}). ${d.get('pesan')}`;
    document.getElementById('formMessage').textContent='Terima kasih, '+d.get('nama')+'! Pesanmu dibuka di WhatsApp.';
    window.open('https://wa.me/6281234567890?text='+encodeURIComponent(teks),'_blank');
    form.reset();
  });
}

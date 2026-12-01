document.addEventListener("DOMContentLoaded", function() {
  
  const btn = document.getElementById('show-btn');
  const img = document.getElementById('sahur-img');

  img.classList.add('hidden');
  
  btn.addEventListener('click', function() {
    img.classList.toggle('hidden');
    
    if (img.classList.contains('hidden')) {
      btn.textContent = "Показать Сахура";
    } else {
      btn.textContent = "Скрыть Сахура";
    }
  });
});

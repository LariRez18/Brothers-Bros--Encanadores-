  
  const form = document.querySelector('.faca-seu-orcamento');
  const mascara = document.querySelector('.mascara-formulario');
  
  function mostrarFormulario() {
        form.style.left = '50%';
        form.style.transform = 'translateX(-50%)';
        mascara.style.visibility = 'visible';
  }

  function esconderFormulario() {
        form.style.left = '-300px';
        form.style.transform = 'translateX(0)';
        mascara.style.visibility = 'hidden';
  }
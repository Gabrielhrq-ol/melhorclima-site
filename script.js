// Multi-page nav (highlights active link based on URL)
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-menu a').forEach(l => {
    if (l.getAttribute('href') === path) l.classList.add('active');
  });
})();

function toggleMobile(){
  const m = document.getElementById('mobileMenu');
  const b = document.querySelector('.burger');
  const isOpen = m.classList.toggle('open');
  if (b) b.setAttribute('aria-expanded', isOpen);
}

function toggleFaq(btn){
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-a');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    const a = i.querySelector('.faq-a');
    if (a) a.style.maxHeight = null;
    const b = i.querySelector('.faq-q');
    if (b) b.setAttribute('aria-expanded', 'false');
  });
  if (!isOpen){
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    btn.setAttribute('aria-expanded', 'true');
  }
}

function setSolTab(tab){
  document.querySelectorAll('.tab-btn').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on);
  });
  document.querySelectorAll('.solution-panel').forEach(p => {
    p.classList.toggle('active', p.dataset.panel === tab);
  });
}

function filterGallery(cat){
  document.querySelectorAll('.gallery-filter .tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  document.querySelectorAll('.gallery-grid figure').forEach(f => {
    f.style.display = (cat === 'all' || f.dataset.cat === cat) ? '' : 'none';
  });
}

function showErr(el, msg){
  el.classList.add('invalid');
  let err = el.parentNode.querySelector('[role="alert"]');
  if (!err){
    err = document.createElement('p');
    err.setAttribute('role','alert');
    el.parentNode.appendChild(err);
  }
  err.textContent = msg;
  el.focus();
}

function clearErr(el){
  el.classList.remove('invalid');
  const err = el.parentNode.querySelector('[role="alert"]');
  if (err) err.remove();
}

function submitOuvidoria(btn){
  const card = btn.closest('.form-card');
  const msgEl = document.getElementById('ouvMensagem');
  clearErr(msgEl);
  if (!msgEl.value.trim()){ showErr(msgEl, 'Escreva sua mensagem antes de enviar.'); return; }

  const nome = document.getElementById('ouvNome').value || 'Não informado';
  const tipo = document.getElementById('ouvTipo').value;
  const email = document.getElementById('ouvEmail').value || 'Não informado';
  const telefone = document.getElementById('ouvTelefone').value || 'Não informado';
  const mensagem = msgEl.value;

  const assunto = `[Ouvidoria] ${tipo} - ${nome}`;
  const corpo = `Tipo: ${tipo}\nNome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}\n\nMensagem:\n${mensagem}\n`;
  window.location.href = 'mailto:melhorclima@outlook.com.br?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  card.querySelector('.form-success').classList.add('show');
}

function submitOrcamento(){
  const val = id => (document.getElementById(id).value || '').trim();
  const nomeEl = document.getElementById('orcNome');
  const telEl = document.getElementById('orcTelefone');
  clearErr(nomeEl); clearErr(telEl);
  if (!nomeEl.value.trim()){ showErr(nomeEl, 'Informe seu nome.'); return; }
  if (telEl.value.replace(/\D/g,'').length < 10){ showErr(telEl, 'Informe um telefone válido com DDD.'); return; }

  const empresa = val('orcEmpresa');
  const cidade = val('orcCidade');
  const segmento = val('orcSegmento');
  const area = val('orcArea');
  const mensagem = val('orcMensagem');

  let text = `Olá! Gostaria de um orçamento de climatização.\n\n`;
  text += `Nome: ${val('orcNome')}\n`;
  text += `Telefone: ${val('orcTelefone')}\n`;
  if (empresa) text += `Empresa: ${empresa}\n`;
  if (cidade) text += `Cidade: ${cidade}\n`;
  if (segmento) text += `Segmento: ${segmento}\n`;
  if (area) text += `Área aproximada: ${area}\n`;
  if (mensagem) text += `Detalhes: ${mensagem}\n`;

  const url = 'https://wa.me/5516996198668?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

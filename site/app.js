(() => {
const PDF = 'nota-fiscal-psicologa.pdf';
const PDF_URL = new URL(PDF, location.href).href;
const ZAP = 'https://wa.me/5519981513412';
const INSTA = 'https://www.instagram.com/contadoravanessafreitas/';
const VINCULO = {conta_propria:'Por conta própria',clinica:'Em clínica',clinica_e_propria:'Nos dois: clínica e por conta própria',ja_tem_empresa:'Já tenho um CNPJ',clt:'Sou CLT'};
const CNPJ = {ja_fiz:'Já fiz',ainda_nao:'Ainda não fiz'};
const FAIXA = {ate_2mil:'Até R$ 2 mil','2a5mil':'De R$ 2 a 5 mil','5a10mil':'De R$ 5 a 10 mil',acima_10mil:'Acima de R$ 10 mil'};

const ua = navigator.userAgent;
const noInsta = /Instagram|FBAN|FBAV/i.test(ua);
const android = /Android/i.test(ua), ios = /iPhone|iPad|iPod/i.test(ua);

const caixa = document.getElementById('caixa');
const s = {i:0,nome:'',instagram:'',vinculo:null,cnpj:null,faixa:null,duvida:'',whatsapp:'',aviso:false,erro:''};
const id = self.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

const svg = (d, c) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${c}" aria-hidden="true">${d}</svg>`;
const I = {
  esq:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', dir:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', ok:'<path d="M20 6 9 17l-5-5"/>',
  baixar:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  livro:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  coracao:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  insta:'<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  zap:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  escudo:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'
};
const CAMPO = 'mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base';
const h3 = t => `<h3 class="text-xl font-bold">${t}</h3>`;
const opc = t => `<span class="font-normal text-[var(--dim)]">${t}</span>`;
const rotulo = (para, t) => `<label for="${para}" class="mt-4 block font-semibold">${t}</label>`;
const escolha = (campo, v, t) => `<button type="button" data-campo="${campo}" data-valor="${v}" aria-pressed="${s[campo] === v}" class="flex min-h-13 w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-semibold ${s[campo] === v ? 'border-[var(--accent)] bg-[var(--lilas)]' : 'border-[var(--border)] bg-[var(--bg)]'}">${t}${s[campo] === v ? svg(I.ok, 'h-5 w-5 shrink-0 text-[var(--accent)]') : ''}</button>`;
const opcoes = (campo, o) => `<div class="mt-4 space-y-3">${Object.entries(o).map(([v, t]) => escolha(campo, v, t)).join('')}</div>`;
const voltar = `<button type="button" data-voltar class="mt-4 flex items-center gap-1 font-semibold text-[var(--dim)]">${svg(I.esq, 'h-4 w-4')} Voltar</button>`;
const rodape = t => `<div class="mt-6 flex items-center justify-between gap-3">${voltar.replace('mt-4 ', '')}<button type="submit" class="flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-6 font-bold text-[var(--on-accent)] disabled:opacity-60">${t}${svg(I.dir, 'h-5 w-5')}</button></div>`;

const passos = () => s.vinculo === 'clt' ? ['seguir','nome','vinculo','duvida','whatsapp']
  : s.vinculo === 'ja_tem_empresa' ? ['seguir','nome','vinculo','faixa','duvida','whatsapp']
  : ['seguir','nome','vinculo','cnpj','faixa','duvida','whatsapp'];
const digitos = () => s.whatsapp.replace(/\D/g, '').length;

const TELA = {
  seguir: () => `<div class="mt-4">${h3('Oi! Que bom que você pediu o passo a passo 💜')}<p class="mt-2 leading-relaxed">Antes de te mandar, me segue aqui no perfil? É onde eu posto as mudanças para psi no CPF e CNPJ.</p><a href="${INSTA}" target="_blank" rel="noreferrer" class="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[var(--accent)] px-5 font-bold text-[var(--accent)]">${svg(I.insta, 'h-5 w-5')}Seguir @contadoravanessafreitas</a><div class="mt-3 grid grid-cols-2 gap-3">${escolha('segue', 'ja', 'Já sigo')}${escolha('segue', 'vou', 'Vou seguir agora')}</div></div>`,
  nome: () => `<form class="mt-4" novalidate>${h3('Como você se chama?')}${rotulo('nome', 'Seu nome')}<input name="nome" id="nome" maxlength="80" autocomplete="name" placeholder="Ex.: Ana Paula" value="${esc(s.nome)}" class="${CAMPO}">${rotulo('instagram', 'Seu @ no Instagram ' + opc('(se quiser)'))}<input name="instagram" id="instagram" maxlength="60" autocomplete="off" placeholder="@seu.perfil" value="${esc(s.instagram)}" class="${CAMPO}">${rodape('Continuar')}</form>`,
  vinculo: () => `<div class="mt-4">${h3('Você atende como?')}${opcoes('vinculo', VINCULO)}${voltar}</div>`,
  cnpj: () => `<div class="mt-4">${h3('Você já fez o CNPJ técnico ou ainda não fez?')}${opcoes('cnpj', CNPJ)}${voltar}</div>`,
  faixa: () => `<div class="mt-4">${h3('E você fatura quanto por mês, mais ou menos?')}<p class="mt-1 text-[var(--dim)]">Só a faixa, sem valor exato e sem nenhum dado seu.</p>${opcoes('faixa', FAIXA)}${voltar}</div>`,
  duvida: () => `<form class="mt-4" novalidate>${h3('Tem alguma dúvida ou precisa de algum auxílio?')}<p class="mt-1 leading-relaxed text-[var(--dim)]">Escreve aqui do seu jeito que eu leio. Se não tiver, é só continuar.</p>${rotulo('duvida', 'Sua pergunta ' + opc('(se quiser)'))}<textarea name="duvida" id="duvida" maxlength="1000" rows="4" placeholder="Ex.: atendo em clínica e particular, como emito a nota de cada um?" class="${CAMPO}">${esc(s.duvida)}</textarea>${rodape('Continuar')}</form>`,
  whatsapp: () => `<form class="mt-4" novalidate>${h3('Última: qual é o seu WhatsApp com DDD?')}<p class="mt-1 leading-relaxed text-[var(--dim)]">É para eu te avisar das mudanças que afetam psi no CPF${s.duvida.trim() ? ' e te responder a dúvida que você deixou' : ''}. Se preferir não passar, tudo bem: o passo a passo aparece aqui do mesmo jeito.</p>${rotulo('whatsapp', 'WhatsApp ' + opc('(opcional)'))}<input name="whatsapp" id="whatsapp" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="(00) 90000-0000" value="${esc(s.whatsapp)}" class="${CAMPO}"><label for="aviso" class="mt-4 flex items-start gap-3"><input id="aviso" name="aviso" type="checkbox" ${s.aviso ? 'checked' : ''} class="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]"><span>Pode me avisar quando sair alguma mudança para a minha faixa.</span></label>${rodape('Receber o passo a passo')}</form>`
};

function desenhar() {
  const p = passos(), n = s.i + 1;
  caixa.innerHTML = `<div aria-hidden="true" class="h-2 overflow-hidden rounded-full bg-[var(--lilas)]"><div class="h-full rounded-full bg-[var(--accent)] transition-all" style="width:${n / p.length * 100}%"></div></div><p class="mt-2 text-sm text-[var(--dim)]">Perguntinha ${n} de ${p.length}</p>${TELA[p[s.i]]()}${s.erro ? `<p role="alert" class="mt-4 font-semibold text-[var(--roxo-vivo)]">${s.erro}</p>` : ''}<p class="mt-5 flex items-start gap-2 text-sm text-[var(--dim)]">${svg(I.escudo, 'mt-0.5 h-4 w-4 shrink-0')}Nunca vou te pedir senha do gov.br, CPF completo ou dado bancário.</p><p class="mt-2 text-sm leading-relaxed text-[var(--dim)]">Privacidade: suas respostas ficam só comigo, para entregar o passo a passo e, se você autorizar, avisar das mudanças. Não vendo nem repasso seus dados.</p>`;
}
const andar = d => { s.erro = ''; s.i = Math.max(0, Math.min(s.i + d, passos().length - 1)); desenhar(); };
const falhou = t => { s.erro = t; desenhar(); };

// Tenta 3 vezes. Se a planilha estiver fora do ar, a pessoa recebe o PDF mesmo assim.
async function gravar(dados) {
  if (!window.PLANILHA_URL) return;
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(window.PLANILHA_URL, {method:'POST', body:JSON.stringify({id, ...dados}), keepalive:true});
      if ((await r.json()).ok) return;
    } catch {}
    await new Promise(r => setTimeout(r, 1500 * (t + 1)));
  }
}
let gravacao = Promise.resolve();

// O navegador de dentro do Instagram costuma bloquear download: ali o botão abre o PDF no Chrome ou no Safari.
function linkPdf() {
  const semHttps = PDF_URL.replace(/^https?:\/\//, '');
  if (noInsta && android) return `href="intent://${semHttps}#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(PDF_URL)};end"`;
  if (noInsta && ios) return `href="x-safari-https://${semHttps}"`;
  return `href="${PDF}" download="${PDF}"`;
}
const botaoPdf = m => `<a ${linkPdf()} data-pdf class="${m}flex min-h-16 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-center text-lg font-bold text-[var(--on-accent)]">${svg(I.baixar, 'h-6 w-6 shrink-0')}Baixar o passo a passo (PDF)</a>`;

function final() {
  const alto = s.vinculo !== 'clt' && (s.faixa === '5a10mil' || s.faixa === 'acima_10mil');
  const nome = s.nome.trim(), emp = s.vinculo === 'ja_tem_empresa';
  gravacao = gravar({tipo:'resposta', nome, instagram:s.instagram, vinculo:VINCULO[s.vinculo], duvida:s.duvida,
    cnpj: s.vinculo === 'clt' || emp ? '' : CNPJ[s.cnpj], faixa: s.vinculo === 'clt' ? '' : FAIXA[s.faixa], whatsapp:s.whatsapp, aviso:s.aviso, qualificado:alto});
  const zap = `${ZAP}?text=${encodeURIComponent(`Oi, Vanessa! Sou ${nome}, psi, respondi as perguntas do passo a passo da nota fiscal e faturo ${(FAIXA[s.faixa] || '').replace(/^./, c => c.toLowerCase())} por mês. Quero a simulação sem compromisso em janeiro.`)}`;
  const p = t => `<p class="leading-relaxed">${t}</p>`;
  const recado = s.vinculo === 'clt' ? p('Como você é CLT, o CNPJ técnico não é para o seu caso: ele é para quem atende por conta própria no CPF. O passo a passo fica com você para quando atender particular. Pode contar! 💜')
    : alto ? p((emp ? 'Nessa faixa, vale conferir se a sua empresa está no enquadramento certo e pagando só o que deve.' : 'Nessa faixa, vale fazer a conta CPF x empresa antes de março.') + ' Estou de recesso agora e volto em janeiro fazendo essas simulações, sem compromisso, pelo WhatsApp.') + `<a href="${esc(zap)}" target="_blank" rel="noreferrer" class="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--roxo)] px-5 font-bold text-white">${svg(I.zap, 'h-5 w-5')}Falar com a Vanessa no WhatsApp</a><p class="mt-3 text-sm leading-relaxed">Chama lá falando que você é psi e a sua faixa, que em janeiro eu te respondo já entendendo seu caso.</p>`
    : emp ? p('Como você já tem CNPJ, usa o passo a passo para conferir a sua nota pela empresa, com os códigos certinhos lá dentro. Se travar em alguma parte, me chama no perfil. Pode contar! 💜')
    : p('Então por enquanto segue no CPF: usa o passo a passo para a nota e mantém Receita Saúde, carnê-leão e INSS em dia. Se sair alguma mudança para a sua faixa, eu aviso no perfil. Pode contar! 💜');
  const dica = noInsta ? `Toca no botão roxo que o PDF abre no ${ios ? 'Safari' : 'navegador do celular'}, para você salvar. 💜` : 'Toca no botão roxo que o PDF <strong>baixa direto no seu aparelho</strong>, para guardar e consultar quando for emitir a nota. 💜';
  caixa.innerHTML = `<div><p class="flex items-center gap-2 text-xl font-bold">${svg(I.coracao, 'h-6 w-6 text-[var(--roxo-vivo)]')}Pronto, ${esc(nome.split(/\s+/)[0])}! Obrigada 💜</p><p class="mt-2 leading-relaxed">Aqui está o passo a passo da nota fiscal, presencial e online. Presta atenção na parte dos códigos, que é onde a maioria trava.</p>${botaoPdf('mt-5 ')}<p class="mt-3 text-center leading-relaxed">${dica}</p><button type="button" data-ler aria-expanded="false" class="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--accent)] px-5 font-bold text-[var(--accent)]">${svg(I.livro, 'h-5 w-5')}<span>Ler aqui na página</span></button><p class="mt-3 text-sm leading-relaxed text-[var(--dim)]">Não baixou? Copia o link aqui embaixo e cola no Chrome ou no Safari.</p><div class="mt-3 flex gap-2"><label for="link-do-pdf" class="sr-only">Link do PDF do passo a passo</label><input id="link-do-pdf" readonly value="${esc(PDF_URL)}" class="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--dim)]"><button type="button" data-copiar class="min-h-11 shrink-0 rounded-full border-2 border-[var(--accent)] px-4 font-bold text-[var(--accent)]">Copiar link</button></div><div id="leitura" hidden></div>${s.duvida.trim() ? '<p class="mt-4 leading-relaxed">Recebi sua dúvida também, pode deixar que eu leio e te respondo. 💜</p>' : ''}<div class="mt-6 border-l-4 border-[var(--accent)] bg-[var(--lilas)] px-4 py-3">${recado}</div></div>`;
  document.getElementById('perguntas').scrollIntoView();
}
const clicouPdf = () => { gravacao = gravacao.then(() => gravar({tipo:'pdf'})); };

caixa.addEventListener('input', e => { const c = e.target.name; if (c) s[c] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; });
caixa.addEventListener('submit', e => {
  e.preventDefault();
  const p = passos()[s.i];
  if (p === 'nome' && s.nome.trim().length < 2) return falhou('Me conta seu nome para eu te entregar o passo a passo.');
  if (p !== 'whatsapp') return andar(1);
  if (s.whatsapp.trim() && digitos() < 10) return falhou('Confere o WhatsApp com DDD, ou deixa em branco que eu entrego do mesmo jeito.');
  if (s.aviso && digitos() < 10) return falhou('Para eu te avisar, deixa seu WhatsApp com DDD, ou desmarca a caixinha que eu entrego do mesmo jeito.');
  final();
});
caixa.addEventListener('click', async e => {
  const b = e.target.closest('button,a'); if (!b) return;
  const d = b.dataset;
  if (d.campo) { s[d.campo] = d.valor; andar(1); }
  else if ('voltar' in d) andar(-1);
  else if ('pdf' in d) clicouPdf();
  else if ('ler' in d) {
    const l = document.getElementById('leitura'), abrir = l.hidden;
    if (abrir && !l.innerHTML) l.innerHTML = `<div class="mt-4 space-y-4">${[1,2,3,4,5,6,7,8].map(n => `<figure><img src="guia-pagina-${n}.jpg" width="1240" height="1754" loading="lazy" alt="Página ${n} de 8 do passo a passo da nota fiscal da psicóloga" class="w-full rounded-xl border border-[var(--border)]" style="height:auto"><figcaption class="mt-1 text-center text-sm text-[var(--dim)]">Página ${n} de 8</figcaption></figure>`).join('')}${botaoPdf('')}</div>`;
    l.hidden = !abrir; b.setAttribute('aria-expanded', abrir); b.lastElementChild.textContent = abrir ? 'Fechar a leitura' : 'Ler aqui na página';
  } else if ('copiar' in d) {
    const c = document.getElementById('link-do-pdf');
    try { await navigator.clipboard.writeText(PDF_URL); b.textContent = 'Copiado 💜'; } catch { c.focus(); c.select(); }
  }
});
desenhar();
})();

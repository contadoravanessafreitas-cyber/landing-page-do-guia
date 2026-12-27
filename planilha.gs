// Recebe as respostas da página e grava na planilha.
const COLUNAS = ['Data', 'Nome', 'Instagram', 'Atende como', 'Dúvida', 'CNPJ técnico', 'Faturamento',
  'WhatsApp', 'Aceita aviso', 'Fatura R$ 5 mil ou mais', 'Clicou no PDF', 'Contato feito', 'Código'];

function doPost(e) {
  const trava = LockService.getScriptLock();
  try {
    trava.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const id = texto(d.id, 60);
    if (!id) return responder({ ok: false });
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (aba.getLastRow() === 0) aba.appendRow(COLUNAS);
    const linha = procurar(aba, id);

    if (d.tipo === 'pdf') {
      if (linha) aba.getRange(linha, 11).setValue('sim');
      return responder({ ok: linha > 0 });
    }
    if (!texto(d.nome, 80)) return responder({ ok: false });
    if (!linha) {
      aba.appendRow([new Date(), texto(d.nome, 80), texto(d.instagram, 60), texto(d.vinculo, 60),
        texto(d.duvida, 1000), texto(d.cnpj, 40), texto(d.faixa, 40), texto(d.whatsapp, 30),
        d.aviso ? 'sim' : 'não', d.qualificado ? 'sim' : 'não', 'não', '', id]);
    }
    return responder({ ok: true });
  } catch (erro) {
    return responder({ ok: false });
  } finally {
    trava.releaseLock();
  }
}

function doGet() {
  return responder({ ok: true, mensagem: 'Planilha conectada' });
}

function procurar(aba, id) {
  const total = aba.getLastRow();
  if (total < 2) return 0;
  const ids = aba.getRange(2, 13, total - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}

// O apóstrofo impede que um texto como "=..." ou "+55..." vire fórmula.
function texto(v, max) {
  const t = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function responder(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

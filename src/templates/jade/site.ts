// Helpers do estilo "jade": páginas do site, serviços e treinamentos da clínica e links
// de contato. Nada de caminho de imagem aqui: o prune_assets.py só lê os .astro, então
// os ícones ficam no mapa literal do JadeSite.astro.
import type { CollectionEntry } from 'astro:content';
import { SERVICOS, TREINAMENTOS, encontrar, type Icone, type ItemCatalogo } from './catalogo';

export type Clinica = CollectionEntry<'clinicas'>['data'];
export type Secao = 'servicos' | 'treinamentos';

// Sem `servicos` no JSON, a clínica mostra o básico de qualquer clínica de saúde ocupacional.
const SERVICOS_PADRAO = ['ASO', 'PCMSO', 'PGR', 'Audiometria', 'Acuidade Visual', 'Espirometria', 'Exames Laboratoriais'];

// Item como a clínica o oferece: com página própria quando casa com o catálogo; senão,
// só o nome (o card leva ao contato).
export interface Oferta {
  nome: string;
  icone: Icone;
  secao: Secao;
  item?: ItemCatalogo;
}

function ofertas(nomes: string[], secao: Secao): Oferta[] {
  const catalogo = secao === 'servicos' ? SERVICOS : TREINAMENTOS;
  const vistos = new Set<string>();
  const saida: Oferta[] = [];
  for (const nome of nomes) {
    const item = encontrar(catalogo, nome);
    const chave = item?.slug ?? nome;
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    saida.push({ nome: item?.curto ?? nome, icone: item?.icone ?? (secao === 'servicos' ? 'pcmso' : 'epi'), secao, item });
  }
  return saida;
}

export const temContato = (c: Clinica) => Boolean(c.whatsapp || c.telefone || c.email || c.endereco);

export const servicosDa = (c: Clinica) => ofertas(c.servicos?.length ? c.servicos : SERVICOS_PADRAO, 'servicos');
export const treinamentosDa = (c: Clinica) => ofertas(c.treinamentos ?? [], 'treinamentos');

export type Pagina =
  | { tipo: 'inicio' }
  | { tipo: 'lista'; secao: Secao }
  | { tipo: 'item'; secao: Secao; item: ItemCatalogo }
  | { tipo: 'sobre' }
  | { tipo: 'contato' }
  | { tipo: 'creditos' };

export interface Rota {
  // caminho depois de /demo/<slug>/, sem barras nas pontas ('' = home)
  rota: string;
  titulo: string;
  pagina: Pagina;
}

// Todas as páginas que a clínica gera: a home, as listas e a página de cada exame e
// treinamento, Sobre nós, Contato e os créditos das fotos. A rota [...rota].astro usa esta
// lista (menos a home) no getStaticPaths.
export function rotasDa(c: Clinica): Rota[] {
  const rotas: Rota[] = [{ rota: '', titulo: c.nome, pagina: { tipo: 'inicio' } }];
  const secoes: [Secao, string, Oferta[]][] = [
    ['servicos', 'Exames, programas e laudos', servicosDa(c)],
    ['treinamentos', 'Treinamentos', treinamentosDa(c)],
  ];
  for (const [secao, titulo, lista] of secoes) {
    if (!lista.length) continue;
    rotas.push({ rota: secao, titulo, pagina: { tipo: 'lista', secao } });
    for (const { item } of lista) {
      if (item) rotas.push({ rota: `${secao}/${item.slug}`, titulo: item.titulo, pagina: { tipo: 'item', secao, item } });
    }
  }
  rotas.push({ rota: 'sobre-nos', titulo: 'Sobre nós', pagina: { tipo: 'sobre' } });
  if (temContato(c)) rotas.push({ rota: 'contato', titulo: 'Contato', pagina: { tipo: 'contato' } });
  rotas.push({ rota: 'creditos', titulo: 'Créditos das fotografias', pagina: { tipo: 'creditos' } });
  return rotas;
}

const digitos = (s: string) => s.replace(/\D/g, '');

export const whatsappBase = (c: Clinica) => (c.whatsapp ? `https://wa.me/55${digitos(c.whatsapp)}` : null);

export function whatsappUrl(c: Clinica, texto?: string) {
  const base = whatsappBase(c);
  if (!base) return null;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

export const telefoneUrl = (c: Clinica) => (c.telefone ? `tel:+55${digitos(c.telefone)}` : null);

// Agendamento: WhatsApp com mensagem pronta; sem WhatsApp, o telefone; sem os dois, null
// (o botão não renderiza).
export const agendarUrl = (c: Clinica, texto: string) => whatsappUrl(c, texto) ?? telefoneUrl(c);

export const redeUrl = (valor: string | undefined, base: string) =>
  !valor ? null : /^https?:/.test(valor) ? valor : `${base}${valor.replace(/^@/, '')}`;

// Ver no mapa: busca da rua e do bairro no OpenStreetMap, sem coordenadas nem rota.
export const mapaBusca = (endereco: string) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(endereco)}`;

// Horários do JSON ("Segunda a sexta: 7h30 às 11h e 13h às 17h30") em linhas de dl.hours,
// com data-days para o system.js marcar o dia de hoje.
const DIAS: Record<string, string> = {
  segunda: 'mon', terca: 'tue', quarta: 'wed', quinta: 'thu', sexta: 'fri', sabado: 'sat', domingo: 'sun',
};
const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function horariosDa(c: Clinica) {
  return (c.horarios ?? []).map((linha) => {
    const [dias, ...resto] = linha.split(':');
    const horas = resto.join(':').trim();
    const achados = semAcento(dias).match(/segunda|terca|quarta|quinta|sexta|sabado|domingo/g) ?? [];
    const codigos = achados.map((d) => DIAS[d]);
    const ate = /\ba\b/.test(semAcento(dias)) && codigos.length === 2;
    return { dias: dias.trim(), horas: horas || linha, codigo: ate ? `${codigos[0]}-${codigos[1]}` : codigos.join(',') };
  });
}

export const ehExterno = (href: string) => /^https?:/.test(href);

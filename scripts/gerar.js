// Gera as imagens do perfil em assets/. Uso: node scripts/gerar.js
// Os ícones vêm do Simple Icons (CC0).
const fs = require('fs');
const path = require('path');

const saida = path.join(__dirname, '..', 'assets');
const ICONES = 'https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons';
const FONTE = '"Segoe UI", system-ui, -apple-system, Helvetica, Arial, sans-serif';
const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const gravar = (nome, svg) => fs.writeFileSync(path.join(saida, nome), svg.trim() + '\n');
// O README não aceita margens, então o espaço entre as peças (8 embaixo, `esq` à esquerda) vai na imagem.
const abrir = (w, h, titulo, css, esq = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-esq} 0 ${w + esq} ${h + 8}" width="${w + esq}" height="${h + 8}" role="img" aria-label="${esc(titulo)}"><style>text{font-family:${FONTE.replace(/"/g, "'")};fill:#fff}${css}</style>`;

// Tecnologias: [arquivo, nome, cor, ícone ou null]
const TECNOLOGIAS = [
  ['kubernetes', 'Kubernetes', '#326ce5', 'kubernetes'],
  ['aws', 'AWS', '#ff9900', null],
  ['terraform', 'Terraform', '#7b42bc', 'terraform'],
  ['argocd', 'Argo CD', '#d4501f', 'argo'],
  ['rancher', 'Rancher', '#0075a8', 'rancher'],
  ['docker', 'Docker', '#1d63ed', 'docker'],
  ['harbor', 'Harbor', '#4a78ad', 'harbor'],
  ['grafana', 'Grafana', '#d9610c', 'grafana'],
  ['prometheus', 'Prometheus', '#c8421e', 'prometheus'],
  ['datadog', 'Datadog', '#632ca6', 'datadog'],
  ['dynatrace', 'Dynatrace', '#1284e0', 'dynatrace'],
  ['azure', 'Azure', '#0078d4', null],
  ['linux', 'Linux', '#3c4350', 'linux'],
  ['python', 'Python', '#3776ab', 'python'],
];

async function tecnologia([arquivo, nome, cor, icone], n) {
  let desenho = `<text x="52" y="53" text-anchor="middle" font-size="${nome.length > 3 ? 18 : 21}" font-weight="700" style="fill:${arquivo === 'aws' ? '#1c1200' : '#fff'}">${nome}</text>`;
  if (icone) {
    const r = await fetch(`${ICONES}/${icone}.svg`);
    if (!r.ok) throw new Error(`ícone ${icone}: HTTP ${r.status}`);
    const d = (await r.text()).match(/<path d="([^"]+)"/)[1];
    desenho = `<path transform="translate(32 25) scale(1.667)" fill="#fff" d="${d}"/>`;
  }
  const css = `@media(prefers-reduced-motion:no-preference){.f{animation:f 4s ease-in-out ${(n * 0.25).toFixed(2)}s infinite}@keyframes f{0%,60%,100%{transform:none}30%{transform:translateY(-5px)}}}`;
  gravar(`tec-${arquivo}.svg`, `${abrir(104, 116, nome, css)}<rect width="104" height="116" rx="16" fill="#0b1f56"/><g class="f"><rect x="22" y="15" width="60" height="60" rx="15" fill="${cor}"/>${desenho}</g><text x="52" y="100" text-anchor="middle" font-size="14" font-weight="600">${nome}</text></svg>`);
}

// Números: [arquivo, valor, título, detalhe]
const NUMEROS = [
  ['clusters', '15+', 'clusters Kubernetes', 'migrados de RKE1 para RKE2'],
  ['downtime', 'Zero', 'indisponibilidade', 'na migração em produção'],
  ['workloads', '30+', 'workloads observados', 'com logs centralizados no Loki'],
  ['troubleshooting', '~25%', 'menos tempo', 'para diagnosticar problemas'],
];

function numero([arquivo, valor, titulo, detalhe], n) {
  const css = `@media(prefers-reduced-motion:no-preference){.b{animation:b 1.1s cubic-bezier(.2,.8,.2,1) ${n * 0.15}s both;transform-origin:0 0}@keyframes b{from{transform:scaleY(0)}}}`;
  gravar(`num-${arquivo}.svg`, `${abrir(410, 120, `${valor} ${titulo} ${detalhe}`, css)}<clipPath id="c"><rect width="410" height="120" rx="16"/></clipPath><g clip-path="url(#c)"><rect width="410" height="120" fill="#0b1f56"/><rect class="b" width="150" height="120" fill="${n % 3 ? '#326ce5' : '#ff9900'}"/></g><text x="75" y="75" text-anchor="middle" font-size="44" font-weight="700" style="fill:${n % 3 ? '#fff' : '#1c1200'}">${valor}</text><text x="172" y="56" font-size="20" font-weight="700">${titulo}</text><text x="172" y="82" font-size="15.5" style="fill:#c9d8ff">${detalhe}</text></svg>`);
}

// Projetos: [repositório, linha 1, linha 2, etiquetas]
const PROJETOS = [
  ['gastos-k8s', 'Controle de gastos em Kubernetes,', 'open source e com custo zero.', ['K3s', 'Argo CD', 'FastAPI']],
  ['lab-devops', 'Laboratório de Kubernetes, do primeiro', 'pod à observabilidade.', ['Ingress', 'HPA', 'Rollout']],
];

function projeto([nome, l1, l2, etiquetas]) {
  let x = 26;
  const chips = etiquetas.map((e) => {
    const w = Math.round(e.length * 8.2 + 24);
    const s = `<rect x="${x}" y="134" width="${w}" height="28" rx="14" fill="#1c3f9c"/><text x="${x + w / 2}" y="153" text-anchor="middle" font-size="14" font-weight="600">${e}</text>`;
    x += w + 8;
    return s;
  }).join('');
  const css = '@media(prefers-reduced-motion:no-preference){.s{animation:s 2.4s ease-in-out infinite}@keyframes s{50%{transform:translateX(6px)}}}';
  gravar(`proj-${nome}.svg`, `${abrir(410, 184, `${nome}: ${l1} ${l2}`, css)}<rect width="410" height="184" rx="16" fill="#0b1f56"/><text x="26" y="50" font-size="25" font-weight="700">${nome}</text><path class="s" d="M352 42h26m-10-10 10 10-10 10" fill="none" stroke="#ff9900" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g font-size="16.5"><text x="26" y="84" style="fill:#c9d8ff">${l1}</text><text x="26" y="107" style="fill:#c9d8ff">${l2}</text></g>${chips}</svg>`);
}

// Certificações: [arquivo, emissor, cor, cor do texto, título, detalhe]
const CERTIFICACOES = [
  ['azure', 'Azure', '#0078d4', '#fff', 'Azure Fundamentals', 'Microsoft Certified, AZ-900'],
  ['aws-wa', 'AWS', '#ff9900', '#1c1200', 'Well-Architected Proficient', 'Amazon Web Services'],
  ['aws-sales', 'AWS', '#ff9900', '#1c1200', 'Partner: Sales Accredited', 'Amazon Web Services'],
  ['dynatrace', 'Dynatrace', '#632ca6', '#fff', 'Dynatrace Essentials', 'Dynatrace'],
  ['udemy', 'Udemy', '#8a2be2', '#fff', 'Docker, Kubernetes e Rancher', 'Curso DevOps Ninja'],
  ['fiap', 'FIAP', '#c4124e', '#fff', 'Docker e Kubernetes', 'Curso com Prometheus e Grafana'],
];

function certificacao([arquivo, emissor, cor, texto, titulo, detalhe]) {
  gravar(`cert-${arquivo}.svg`, `${abrir(410, 96, `${titulo}, ${detalhe}: ver certificado`, '')}<rect width="410" height="96" rx="16" fill="#0b1f56"/><rect x="16" y="16" width="76" height="64" rx="12" fill="${cor}"/><text x="54" y="${emissor.length > 6 ? 52 : 54}" text-anchor="middle" font-size="${emissor.length > 6 ? 13.5 : 18}" font-weight="700" style="fill:${texto}">${emissor}</text><text x="108" y="34" font-size="17" font-weight="700">${titulo}</text><text x="108" y="55" font-size="14" style="fill:#c9d8ff">${detalhe}</text><text x="108" y="78" font-size="14" font-weight="600" style="fill:#ffb340">Ver certificado ↗</text></svg>`);
}

function terminal() {
  const linhas = [
    ['$ ', 'kubectl describe engineer bruce'],
    ['Name:      ', 'Bruce Missias'],
    ['Role:      ', 'Cloud Engineer'],
    ['Namespace: ', 'sao-paulo'],
    ['Labels:    ', 'devops, sre, gitops'],
    ['Status:    ', 'Running'],
    ['Restarts:  ', '0 (movido a café)'],
    ['$ ', ''],
  ];
  const css = `.m{font-family:Consolas,'SFMono-Regular',Menlo,monospace;font-size:17px;white-space:pre}@media(prefers-reduced-motion:no-preference){.l{animation:l .3s both}@keyframes l{from{opacity:0}}.k{animation:k 1.1s steps(1) infinite}@keyframes k{50%{opacity:0}}}`;
  const corpo = linhas.map(([a, b], i) => `<text class="m l" x="24" y="${82 + i * 29}" xml:space="preserve" style="animation-delay:${i ? 0.9 + i * 0.25 : 0.2}s"><tspan fill="${a === '$ ' ? '#ff9900' : '#8fb0ff'}">${a}</tspan><tspan fill="${b === 'Running' ? '#5fe08a' : '#fff'}">${esc(b)}</tspan></text>`).join('');
  gravar('terminal.svg', `${abrir(430, 312, 'Terminal: Bruce Missias, Cloud Engineer em São Paulo, status Running', css, 18)}<rect width="430" height="312" rx="16" fill="#0b1f56"/><path d="M0 44V16A16 16 0 0 1 16 0H414A16 16 0 0 1 430 16V44Z" fill="#16398f"/><circle cx="26" cy="22" r="6" fill="#ff6b5e"/><circle cx="48" cy="22" r="6" fill="#ff9900"/><circle cx="70" cy="22" r="6" fill="#5fe08a"/><text x="215" y="27" text-anchor="middle" font-size="14" style="fill:#c9d8ff">bruce@cluster</text>${corpo}<rect class="k" x="45" y="270" width="10" height="19" fill="#fff"/></svg>`);
}

terminal();
NUMEROS.forEach(numero);
PROJETOS.forEach(projeto);
CERTIFICACOES.forEach(certificacao);
Promise.all(TECNOLOGIAS.map(tecnologia)).then(() => console.log('Imagens geradas em assets/'));

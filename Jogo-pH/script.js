// ===== 1. DADOS =====
const coresPH = [
  '#e8272b', '#ee3a2a', '#f15a24', '#f7861e', '#f9a825',
  '#fbc02d', '#cddc39', '#4caf50', '#26a69a', '#29b6f6',
  '#1e88e5', '#3f51b5', '#5e35b1', '#7b1fa2', '#4a148c'
];

const historia =
  'Anos atrás, as máquinas dominaram o mundo. Seus vazamentos mudaram o pH ' +
  'dos rios e dos solos, e a vida começou a desaparecer. Neste laboratório ' +
  'esquecido, a última estação de análise ainda guarda a esperança. ' +
  'Recupere os equipamentos, domine a escala de pH e restaure o equilíbrio! ' +
  'Em todos os desafios, considere a temperatura de 25 °C.';

// Cada cenário tem: nome, tema (classe de cor no CSS), plataformas e equipamentos.
// "altura" = distância em pixels entre a base do cenário e o topo da plataforma.
// Cada equipamento tem 'perguntas' em dificuldade crescente. Considere sempre 25 °C (pH + pOH = 14).
const cenarios = [

  // ---------- CENÁRIO 1 ----------
  {
    nome: 'Laboratório Principal',
    tema: 'lab',
    plataformas: [
      { x: 60,  altura: 130, w: 160 },
      { x: 270, altura: 220, w: 160 },
      { x: 520, altura: 310, w: 160 }
    ],
    objetos: [
      {
        emoji: '🧪', x: 110, altura: 130,
        desafio: {
          titulo: '🧪 Amostra do rio',
          perguntas: [
            {
              enunciado: 'O sensor registra [H⁺] = 1×10⁻³ mol/L. Qual é o pH da amostra?',
              opcoes: ['pH = 3', 'pH = −3', 'pH = 11', 'pH = 0,001'],
              correta: 0,
              dica: 'Use pH = −log[H⁺]. Lembre que log(10⁻³) = −3.',
              explicacao: 'pH = −log(10⁻³) = 3. A amostra é ácida.'
            },
            {
              enunciado: 'Outra amostra do rio tem pH = 9. Como ela é classificada?',
              opcoes: ['Básica', 'Ácida', 'Neutra', 'Não dá para saber'],
              correta: 0,
              dica: 'A 25 °C, o pH neutro é 7. Acima de 7 a solução é de um tipo, abaixo de 7 é do outro.',
              explicacao: 'pH maior que 7 indica solução básica (alcalina).'
            },
            {
              enunciado: 'Um vazamento despejou HCl (ácido forte) no rio, e a concentração ficou em 0,01 mol/L. Qual é o pH? (O HCl ioniza por completo.)',
              opcoes: ['pH = 2', 'pH = 12', 'pH = 0,01', 'pH = 1'],
              correta: 0,
              dica: 'Ácido forte ioniza por completo, então [H⁺] = 0,01 = 10⁻² mol/L.',
              explicacao: '[H⁺] = 10⁻² mol/L, então pH = −log(10⁻²) = 2.'
            }
          ]
        }
      },
      {
        emoji: '🔬', x: 320, altura: 220,
        desafio: {
          titulo: '🔬 Microscópio de solo',
          perguntas: [
            {
              enunciado: 'A análise do solo indica pH = 5. Qual é a concentração de H⁺?',
              opcoes: ['10⁻⁵ mol/L', '10⁵ mol/L', '5×10⁻¹ mol/L', '10⁻⁹ mol/L'],
              correta: 0,
              dica: 'Inverta a fórmula: [H⁺] = 10⁻ᵖᴴ.',
              explicacao: '[H⁺] = 10⁻⁵ mol/L. Cada unidade de pH muda a concentração por um fator de 10.'
            },
            {
              enunciado: 'Uma amostra de solo tem [OH⁻] = 1×10⁻⁴ mol/L. Qual é o pOH?',
              opcoes: ['pOH = 4', 'pOH = 10', 'pOH = −4', 'pOH = 14'],
              correta: 0,
              dica: 'O pOH funciona como o pH, mas com o OH⁻: pOH = −log[OH⁻].',
              explicacao: 'pOH = −log(10⁻⁴) = 4.'
            },
            {
              enunciado: 'Outra amostra de solo está contaminada com NaOH (base forte) a 0,001 mol/L. Qual é o pH? (O NaOH se dissocia por completo.)',
              opcoes: ['pH = 11', 'pH = 3', 'pH = 10', 'pH = 14'],
              correta: 0,
              dica: 'Primeiro ache o pOH: [OH⁻] = 10⁻³. Depois use pH + pOH = 14.',
              explicacao: 'pOH = 3, então pH = 14 − 3 = 11. A amostra é básica.'
            }
          ]
        }
      },
      {
        emoji: '💻', x: 570, altura: 310,
        desafio: {
          titulo: '💻 Estação de diluição',
          perguntas: [
            {
              enunciado: 'Uma solução de pH 2 é diluída 100 vezes com água pura. Qual é o pH aproximado da nova solução?',
              opcoes: ['pH = 4', 'pH = 0', 'pH = 0,02', 'pH = 12'],
              correta: 0,
              dica: 'Diluir 100 vezes divide [H⁺] por 100. Quanto vale 10⁻² ÷ 10²?',
              explicacao: '[H⁺] passa de 10⁻² para 10⁻⁴ mol/L, então pH = 4. A solução ficou menos ácida.'
            },
            {
              enunciado: 'A solução A tem pH 3 e a solução B tem pH 5. Quantas vezes A tem mais H⁺ que B?',
              opcoes: ['100 vezes', '2 vezes', '10 vezes', '1000 vezes'],
              correta: 0,
              dica: 'Compare [H⁺]: A tem 10⁻³ e B tem 10⁻⁵. Divida uma pela outra.',
              explicacao: '10⁻³ ÷ 10⁻⁵ = 10², ou seja, 100 vezes. Cada unidade de pH vale um fator de 10.'
            },
            {
              enunciado: 'Use log 2 ≈ 0,30. Qual é o pH de uma solução com [H⁺] = 2×10⁻³ mol/L?',
              opcoes: ['pH ≈ 2,7', 'pH ≈ 3,3', 'pH = 3', 'pH = 2'],
              correta: 0,
              dica: 'log(2×10⁻³) = log 2 + log 10⁻³ = 0,30 − 3. Depois troque o sinal.',
              explicacao: 'log[H⁺] = 0,30 − 3 = −2,7, então pH = 2,7. É mais ácida que pH 3, porque tem mais H⁺ que 10⁻³.'
            }
          ]
        }
      }
    ]
  },

  // ---------- CENÁRIO 2 ----------
  {
    nome: 'Estufa Invadida',
    tema: 'estufa',
    plataformas: [
      { x: 80,  altura: 130, w: 160 },
      { x: 300, altura: 220, w: 160 },
      { x: 520, altura: 130, w: 160 },
      { x: 700, altura: 220, w: 160 }
    ],
    objetos: [
      {
        emoji: '🌱', x: 130, altura: 130,
        desafio: {
          titulo: '🌱 Solo da estufa',
          perguntas: [
            {
              enunciado: 'Uma planta prefere solo levemente ácido, com [H⁺] entre 10⁻⁶ e 10⁻⁵ mol/L. Qual faixa de pH corresponde a isso?',
              opcoes: ['Entre 5 e 6', 'Entre 6 e 7', 'Entre 8 e 9', 'Entre 1 e 2'],
              correta: 0,
              dica: 'Converta cada extremo com pH = −log[H⁺].',
              explicacao: '[H⁺] = 10⁻⁵ dá pH 5 e [H⁺] = 10⁻⁶ dá pH 6. A faixa é de pH 5 a 6.'
            },
            {
              enunciado: 'O solo está com pH 4, mas o ideal é pH 6. Para chegar ao ideal, a [H⁺] precisa:',
              opcoes: ['Diminuir 100 vezes', 'Aumentar 100 vezes', 'Diminuir 2 vezes', 'Aumentar 2 vezes'],
              correta: 0,
              dica: 'Compare 10⁻⁴ (pH 4) com 10⁻⁶ (pH 6). Para onde vai a concentração?',
              explicacao: 'A [H⁺] passa de 10⁻⁴ para 10⁻⁶ mol/L, ou seja, cai 100 vezes.'
            }
          ]
        }
      },
      {
        emoji: '💧', x: 350, altura: 220,
        desafio: {
          titulo: '💧 Tanque de irrigação',
          perguntas: [
            {
              enunciado: 'A água do tanque tem pOH = 5. Qual é o pH?',
              opcoes: ['pH = 9', 'pH = 5', 'pH = 19', 'pH = 2'],
              correta: 0,
              dica: 'A 25 °C, pH + pOH = 14.',
              explicacao: 'pH = 14 − 5 = 9. A água é levemente básica.'
            },
            {
              enunciado: 'Outra amostra do tanque tem [OH⁻] = 1×10⁻⁶ mol/L. Qual é o pH?',
              opcoes: ['pH = 8', 'pH = 6', 'pH = 7', 'pH = 10'],
              correta: 0,
              dica: 'Calcule o pOH = −log[OH⁻] e depois use pH = 14 − pOH.',
              explicacao: 'pOH = 6, então pH = 14 − 6 = 8.'
            }
          ]
        }
      },
      {
        emoji: '🧫', x: 750, altura: 220,
        desafio: {
          titulo: '🧫 Cultura de bactérias',
          perguntas: [
            {
              enunciado: 'Uma bactéria só sobrevive entre pH 6 e 8. A cultura tem [H⁺] = 1×10⁻⁹ mol/L. Ela sobrevive?',
              opcoes: [
                'Não: o pH é 9, acima da faixa',
                'Sim: o pH é 9, dentro da faixa',
                'Não: o pH é 5, abaixo da faixa',
                'Sim: o pH é 5, dentro da faixa'
              ],
              correta: 0,
              dica: 'Calcule o pH da cultura e compare com a faixa de 6 a 8.',
              explicacao: 'pH = −log(10⁻⁹) = 9, que está acima de 8. A bactéria não sobrevive.'
            },
            {
              enunciado: 'Uma cultura tem pH 7 e outra tem pH 6. A segunda tem [H⁺] quantas vezes maior que a primeira?',
              opcoes: ['10 vezes', '7 vezes', '2 vezes', '100 vezes'],
              correta: 0,
              dica: 'Compare 10⁻⁷ com 10⁻⁶. Uma unidade de pH vale qual fator?',
              explicacao: '10⁻⁶ ÷ 10⁻⁷ = 10. Cada unidade de pH muda a [H⁺] por um fator de 10.'
            }
          ]
        }
      }
    ]
  },

  // ---------- CENÁRIO 3 ----------
  {
    nome: 'Reservatório de Água',
    tema: 'reservatorio',
    plataformas: [
      { x: 40,  altura: 120, w: 128 },
      { x: 240, altura: 210, w: 128 },
      { x: 440, altura: 300, w: 128 },
      { x: 640, altura: 210, w: 128 }
    ],
    objetos: [
      {
        emoji: '🛢️', x: 90, altura: 120,
        desafio: {
          titulo: '🛢️ Barril de resíduos',
          perguntas: [
            {
              enunciado: 'O barril contém HNO₃ (ácido forte) a 0,1 mol/L. Qual é o pH? (O HNO₃ ioniza por completo.)',
              opcoes: ['pH = 1', 'pH = 0,1', 'pH = 13', 'pH = 10'],
              correta: 0,
              dica: '0,1 mol/L é o mesmo que 10⁻¹ mol/L.',
              explicacao: '[H⁺] = 10⁻¹ mol/L, então pH = 1.'
            },
            {
              enunciado: 'Outro barril contém Ca(OH)₂ (base forte) a 0,005 mol/L. Cada unidade de Ca(OH)₂ libera 2 OH⁻. Qual é o pH?',
              opcoes: ['pH = 12', 'pH ≈ 11,7', 'pH = 2', 'pH = 3'],
              correta: 0,
              dica: 'Não esqueça do 2: [OH⁻] = 2 × 0,005 = 0,01 mol/L.',
              explicacao: '[OH⁻] = 10⁻² mol/L, então pOH = 2 e pH = 14 − 2 = 12.'
            }
          ]
        }
      },
      {
        emoji: '⚗️', x: 490, altura: 300,
        desafio: {
          titulo: '⚗️ Tanque de neutralização',
          perguntas: [
            {
              enunciado: 'Misturam-se volumes iguais de HCl 0,1 mol/L e NaOH 0,1 mol/L. Como fica a solução final?',
              opcoes: ['Neutra, pH ≈ 7', 'Ácida, pH = 1', 'Básica, pH = 13', 'Ácida, pH ≈ 4'],
              correta: 0,
              dica: 'Mesma quantidade de H⁺ e de OH⁻: um cancela o outro.',
              explicacao: 'H⁺ + OH⁻ → H₂O. As quantidades são iguais, então sobra só água e sal: solução neutra.'
            },
            {
              enunciado: 'Quantos mL de HCl 0,1 mol/L são necessários para neutralizar 100 mL de NaOH 0,05 mol/L?',
              opcoes: ['50 mL', '100 mL', '200 mL', '5 mL'],
              correta: 0,
              dica: 'Calcule os mols de NaOH (concentração × volume em litros) e divida pela concentração do HCl.',
              explicacao: 'NaOH: 0,05 × 0,1 L = 0,005 mol. HCl: 0,005 ÷ 0,1 = 0,05 L, ou seja, 50 mL.'
            }
          ]
        }
      },
      {
        emoji: '🧴', x: 690, altura: 210,
        desafio: {
          titulo: '🧴 Reagente de limpeza',
          perguntas: [
            {
              enunciado: 'Um produto de limpeza tem pH 12. Qual é o pOH e a [OH⁻]?',
              opcoes: [
                'pOH = 2; [OH⁻] = 10⁻² mol/L',
                'pOH = 12; [OH⁻] = 10⁻¹² mol/L',
                'pOH = 2; [OH⁻] = 10⁻¹² mol/L',
                'pOH = 14; [OH⁻] = 10⁻¹⁴ mol/L'
              ],
              correta: 0,
              dica: 'pOH = 14 − pH. Depois use [OH⁻] = 10⁻ᵖᴼᴴ.',
              explicacao: 'pOH = 14 − 12 = 2, então [OH⁻] = 10⁻² mol/L.'
            },
            {
              enunciado: 'O produto de pH 12 é diluído 10 vezes com água pura. Qual é o novo pH?',
              opcoes: ['pH = 11', 'pH = 13', 'pH = 12', 'pH = 2'],
              correta: 0,
              dica: 'Diluir uma base divide a [OH⁻] por 10. Veja o que acontece com o pOH.',
              explicacao: '[OH⁻] passa de 10⁻² para 10⁻³, então pOH = 3 e pH = 11. Diluir uma base aproxima o pH de 7.'
            }
          ]
        }
      }
    ]
  },

  // ---------- CENÁRIO 4 ----------
  {
    nome: 'Núcleo Central',
    tema: 'nucleo',
    plataformas: [
      { x: 60,  altura: 130, w: 128 },
      { x: 230, altura: 220, w: 128 },
      { x: 400, altura: 310, w: 128 },
      { x: 570, altura: 220, w: 128 },
      { x: 700, altura: 140, w: 128 }
    ],
    objetos: [
      {
        emoji: '🔋', x: 270, altura: 220,
        desafio: {
          titulo: '🔋 Bateria de ácido',
          perguntas: [
            {
              enunciado: 'Use log 3 ≈ 0,48. Qual é o pH de uma solução com [H⁺] = 3×10⁻⁴ mol/L?',
              opcoes: ['pH ≈ 3,5', 'pH ≈ 4,5', 'pH = 3', 'pH ≈ 4,1'],
              correta: 0,
              dica: 'log(3×10⁻⁴) = log 3 + log 10⁻⁴ = 0,48 − 4. Depois troque o sinal.',
              explicacao: 'log[H⁺] = 0,48 − 4 = −3,52, então pH ≈ 3,5.'
            },
            {
              enunciado: 'Um ácido tem pH = 2,3. Use log 2 ≈ 0,30 (então log 5 ≈ 0,70). Qual é a [H⁺] aproximada?',
              opcoes: ['5×10⁻³ mol/L', '2×10⁻³ mol/L', '2,3×10⁻² mol/L', '5×10⁻² mol/L'],
              correta: 0,
              dica: 'Escreva 2,3 = 3 − 0,7. Então [H⁺] = 10⁻³ × 10^0,7. Quem tem log igual a 0,70?',
              explicacao: '[H⁺] = 10^−2,3 = 10⁻³ × 10^0,7 = 5×10⁻³ mol/L, porque log 5 ≈ 0,70.'
            }
          ]
        }
      },
      {
        emoji: '🤖', x: 450, altura: 310,
        desafio: {
          titulo: '🤖 Unidade de controle',
          perguntas: [
            {
              enunciado: 'A máquina dissolve 0,001 mol de NaOH em um tanque com 10 L de água. Qual é o pH? (Ignore a variação de volume.)',
              opcoes: ['pH = 10', 'pH = 3', 'pH = 11', 'pH = 4'],
              correta: 0,
              dica: 'Concentração = mols ÷ litros. Depois ache o pOH e use pH = 14 − pOH.',
              explicacao: '[OH⁻] = 0,001 ÷ 10 = 10⁻⁴ mol/L, então pOH = 4 e pH = 10.'
            },
            {
              enunciado: 'Em uma solução a 25 °C, [OH⁻] = 100 × [H⁺]. Sabendo que [H⁺] × [OH⁻] = 10⁻¹⁴, qual é o pH?',
              opcoes: ['pH = 8', 'pH = 6', 'pH = 7', 'pH = 9'],
              correta: 0,
              dica: 'Substitua: [H⁺] × 100 × [H⁺] = 10⁻¹⁴. Então [H⁺]² = 10⁻¹⁶.',
              explicacao: '[H⁺]² = 10⁻¹⁶, logo [H⁺] = 10⁻⁸ mol/L e pH = 8.'
            }
          ]
        }
      },
      {
        emoji: '🧬', x: 610, altura: 220,
        desafio: {
          titulo: '🧬 Sensor do núcleo',
          perguntas: [
            {
              enunciado: 'Misturam-se 100 mL de HCl 0,2 mol/L com 100 mL de NaOH 0,1 mol/L. Use log 2 ≈ 0,30 (então log 5 ≈ 0,70). Qual é o pH da mistura?',
              opcoes: ['pH ≈ 1,3', 'pH = 1', 'pH = 7', 'pH ≈ 2,3'],
              correta: 0,
              dica: 'Sobra ácido: 0,02 mol de H⁺ − 0,01 mol de OH⁻ = 0,01 mol de H⁺, num volume total de 0,2 L.',
              explicacao: '[H⁺] = 0,01 ÷ 0,2 = 5×10⁻² mol/L. pH = 2 − log 5 = 2 − 0,70 = 1,3.'
            },
            {
              enunciado: 'Uma solução de HCl a 10⁻⁸ mol/L não tem pH 8. Por quê?',
              opcoes: [
                'A água contribui com cerca de 10⁻⁷ mol/L de H⁺, e o pH fica um pouco abaixo de 7',
                'O HCl não ioniza em concentrações baixas',
                'O pH de uma solução nunca passa de 7',
                'O log de 10⁻⁸ é positivo'
              ],
              correta: 0,
              dica: 'Um ácido não consegue deixar a solução básica. Pense na [H⁺] que a própria água já tem.',
              explicacao: 'A água pura tem [H⁺] = 10⁻⁷ mol/L, maior que o 10⁻⁸ do ácido. O pH real fica em torno de 6,98: levemente ácido, nunca 8.'
            }
          ]
        }
      }
    ]
  }
];

// ===== 2. FUNÇÕES DAS TELAS =====

// Cria os 15 quadradinhos coloridos (pH 0 a 14) dentro do elemento com o id indicado
function criarEscalaPH(idContainer) {
  const container = document.getElementById(idContainer);
  coresPH.forEach((cor, ph) => {
    const cubo = document.createElement('div');
    cubo.className = 'cubo-ph';
    cubo.style.backgroundColor = cor;
    cubo.textContent = ph;
    container.appendChild(cubo);
  });
}

// Faixa de pH da tela final: o estilo é aplicado direto nos elementos
function criarEscalaFinal() {
  const container = document.getElementById('escala-final');
  container.innerHTML = '';
  container.style.cssText =
    'display: grid; grid-template-columns: repeat(15, minmax(0, 1fr)); width: min(660px, 100%);';

  coresPH.forEach((cor, ph) => {
    const cubo = document.createElement('div');
    cubo.style.cssText =
      'aspect-ratio: 1; display: flex; align-items: center; justify-content: center; ' +
      'font-size: 10px; color: #000; border: 2px solid #0d0b1e; background-color: ' + cor + ';';
    cubo.textContent = ph;
    container.appendChild(cubo);
  });
}

// Troca de tela: remove "ativa" de todas e coloca só na escolhida
function mostrarTela(id) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
}

// Efeito de máquina de escrever
function digitarTexto(elemento, texto, velocidade = 30) {
  elemento.textContent = '';
  let i = 0;
  const intervalo = setInterval(() => {
    elemento.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(intervalo);
  }, velocidade);
}

// ===== SONS (gerados pelo navegador, sem arquivos) =====
let audioCtx = null;
let somLigado = true;

function tocar(freq, duracao, tipo = 'square', volume = 0.07, atraso = 0) {
  if (!somLigado) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + atraso;
    const osc = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t);
    ganho.gain.setValueAtTime(volume, t);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t + duracao);
    osc.connect(ganho);
    ganho.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + duracao);
  } catch (e) { /* sem áudio: o jogo continua normal */ }
}

const sons = {
  pulo:        () => { tocar(330, 0.08); tocar(494, 0.1, 'square', 0.07, 0.06); },
  acerto:      () => { tocar(523, 0.1); tocar(659, 0.1, 'square', 0.07, 0.09); tocar(784, 0.18, 'square', 0.07, 0.18); },
  erro:        () => { tocar(180, 0.22, 'sawtooth', 0.08); tocar(130, 0.28, 'sawtooth', 0.08, 0.12); },
  dano:        () => { tocar(110, 0.3, 'sawtooth', 0.1); },
  recuperado:  () => { [523, 659, 784, 1047].forEach((f, i) => tocar(f, 0.14, 'triangle', 0.09, i * 0.09)); },
  porta:       () => { tocar(392, 0.12, 'triangle', 0.09); tocar(587, 0.2, 'triangle', 0.09, 0.1); },
  semVidas:    () => { [392, 330, 262, 196].forEach((f, i) => tocar(f, 0.2, 'sawtooth', 0.08, i * 0.16)); },
  vitoria:     () => { [523, 659, 784, 659, 784, 1047].forEach((f, i) => tocar(f, 0.16, 'triangle', 0.09, i * 0.12)); }
};

// ===== 3. LABORATÓRIO (VISTA LATERAL) =====

// --- Sprites ---
// Tenta carregar a imagem. Se o arquivo não existir, o jogo continua com a aparência provisória.
function usarSprite(el, arquivo, aoCarregar) {
  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = 'url(' + arquivo + ')';
    el.classList.add('com-sprite');
    if (aoCarregar) aoCarregar();
  };
  img.src = arquivo;
}

// --- Elementos fixos do HTML ---
const cenario     = document.getElementById('cenario');
const dica        = document.getElementById('dica');
const contador    = document.getElementById('contador');
const nomeCenario = document.getElementById('nome-cenario');
const elVidas     = document.getElementById('hud-vidas');
const elPontos    = document.getElementById('hud-pontos');

// --- Configurações (fáceis de mudar) ---
const LARGURA_JOGADOR = 48;     // sprite de 16 px de largura, ampliado 3x
const ALTURA_JOGADOR  = 60;     // sprite de 20 px de altura, ampliado 3x
const VELOCIDADE      = 220;    // pixels por segundo (andar)
const GRAVIDADE       = 1800;   // quanto maior, mais rápido ele cai
const FORCA_PULO      = 700;    // quanto maior, mais alto ele pula

// Ordem dos quadros no personagem.png (0 a 3, da esquerda para a direita)
const QUADROS_ANDANDO = [0, 1, 2, 3];   // ciclo completo da caminhada
const QUADRO_PARADO   = 0;              // 1º frame
const QUADRO_PULO     = 1;              // pernas abertas

// Vidas e pontos (fáceis de mudar)
const VIDAS_POR_CENARIO    = 5;                // vidas no começo de cada cenário
const PONTOS_POR_TENTATIVA = [100, 50, 25];    // 1ª tentativa, 2ª, 3ª em diante
const TOTAL_PERGUNTAS = cenarios.reduce(
  (soma, c) => soma + c.objetos.reduce((s, o) => s + o.desafio.perguntas.length, 0), 0
);

// --- Estado do jogo ---
let jogador = { x: 0, y: 0, w: LARGURA_JOGADOR, h: ALTURA_JOGADOR, vy: 0, noChao: false, dir: 1, tempoAnim: 0 };
let personagem;             // elemento HTML do personagem
let porta;                  // porta que leva ao próximo cenário
let plataformas = [];       // lista de superfícies onde se pode pisar
let objetos = [];           // lista de objetos interativos
let teclas = {};            // teclas apertadas agora
let jogando = false;
let ultimoTempo = 0;
let objetoPerto = null;
let portaPerto = false;
let recuperados = 0;        // equipamentos recuperados no cenário atual
let cenarioAtual = 0;       // posição na lista "cenarios"
let painelAberto = false;   // true enquanto o desafio está na tela
let objetoAtual = null;     // objeto cujo desafio está aberto

let vidas = VIDAS_POR_CENARIO;
let pontos = 0;
let acertosPrimeira = 0;    // perguntas acertadas sem nenhum erro
let totalErros = 0;
let salvo = { pontos: 0, acertosPrimeira: 0, totalErros: 0 };   // placar no início do cenário
let fimDeVidas = false;     // true quando o painel mostra "Sem vidas"

// Monta o cenário atual: chão, prateleiras, equipamentos, porta e personagem
function montarCenario() {
  const c = cenarios[cenarioAtual];
  const W = cenario.clientWidth;
  const H = cenario.clientHeight;
  cenario.innerHTML = '';                 // limpa o cenário anterior
  cenario.className = 'tema-' + c.tema;   // muda as cores conforme o tema
  cenario.style.backgroundImage = '';     // limpa o fundo do cenário anterior
  usarSprite(cenario, 'img/fundo-' + c.tema + '.png');

  // O chão é igual em todos os cenários; as outras plataformas vêm dos dados
  plataformas = [{ x: 0, y: H - 40, w: W, h: 40, tipo: 'chao' }];
  c.plataformas.forEach(p => {
    plataformas.push({ x: p.x, y: H - p.altura, w: p.w, h: 16 });
  });

  plataformas.forEach(p => {
    const el = document.createElement('div');
    el.className = p.tipo === 'chao' ? 'chao' : 'plataforma';
    usarSprite(el, p.tipo === 'chao' ? 'img/chao.png' : 'img/plataforma.png');
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.width = p.w + 'px';
    el.style.height = p.h + 'px';
    cenario.appendChild(el);
  });

  // Equipamentos
  objetos = c.objetos.map((d, i) => {
    const el = document.createElement('div');
    el.className = 'objeto';
    el.textContent = d.emoji;
    const o = { el: el, x: d.x, y: H - d.altura - 48, w: 48, h: 48, desafio: d.desafio, etapa: 0, errosAtual: 0 };  // 48 = tamanho do objeto
    el.style.left = o.x + 'px';
    el.style.top = o.y + 'px';
    cenario.appendChild(el);
    // Sprite: obj-CENÁRIO-EQUIPAMENTO.png (ex.: obj-1-1.png). Ao carregar, o emoji some.
    usarSprite(el, 'img/obj-' + (cenarioAtual + 1) + '-' + (i + 1) + '.png', () => { el.textContent = ''; });
    return o;
  });

  // Porta no canto direito do chão (começa trancada)
  const elPorta = document.createElement('div');
  elPorta.className = 'porta trancada';
  elPorta.textContent = '🚪';
  porta = { el: elPorta, x: W - 70, y: H - 40 - 80, w: 56, h: 80 };
  elPorta.style.left = porta.x + 'px';
  elPorta.style.top = porta.y + 'px';
  cenario.appendChild(elPorta);
  usarSprite(elPorta, 'img/porta.png', () => { elPorta.textContent = ''; });

  // Personagem
  personagem = document.createElement('div');
  personagem.id = 'personagem';
  personagem.style.width = jogador.w + 'px';
  personagem.style.height = jogador.h + 'px';
  cenario.appendChild(personagem);
  usarSprite(personagem, 'img/personagem.png');

    // Posição inicial: no chão, à esquerda
  jogador.x = 20;
  jogador.y = H - 40 - jogador.h;
  jogador.vy = 0;
  jogador.noChao = true;
  jogador.tempoAnim = 0;

  // Desenha o personagem já na posição inicial (sem esperar o primeiro quadro do jogo)
  personagem.style.left = jogador.x + 'px';
  personagem.style.top  = jogador.y + 'px';
  personagem.style.backgroundPositionX = (-QUADRO_PARADO * LARGURA_JOGADOR) + 'px';
  personagem.style.transform = 'none';
  jogador.dir = 1;

  // Placar do cenário
  recuperados = 0;
  contador.textContent = 0;
  nomeCenario.textContent = c.nome;

  // Guarda o placar de agora (para voltar a ele se as vidas acabarem) e renova as vidas
  salvo = { pontos: pontos, acertosPrimeira: acertosPrimeira, totalErros: totalErros };
  vidas = VIDAS_POR_CENARIO;
  atualizarPlacar();
}

// Passa para o próximo cenário (ou termina o jogo)
function avancarCenario() {
  sons.porta();                                  // ← NOVO
  cenarioAtual++;
  if (cenarioAtual >= cenarios.length) {
    jogando = false;
    sons.vitoria();                              // ← NOVO
    criarEscalaFinal();
    mostrarResumoFinal();
    mostrarTela('tela-final');
    return;
  }
  montarCenario();
}

// Prepara e começa o laboratório
function iniciarLaboratorio() {
  mostrarTela('tela-laboratorio');   // primeiro mostra a tela, para medir o tamanho certo
  cenarioAtual = 0;
  pontos = 0;
  acertosPrimeira = 0;
  totalErros = 0;
  fimDeVidas = false;
  montarCenario();
  jogando = true;
  ultimoTempo = performance.now();
  requestAnimationFrame(loop);
}

// Coração do jogo: roda ~60 vezes por segundo
function loop(agora) {
  if (!jogando) return;
  let dt = (agora - ultimoTempo) / 1000;
  ultimoTempo = agora;
  if (dt > 0.05) dt = 0.05;

  // Com o desafio aberto, o personagem fica parado
  if (!painelAberto) {
    mover(dt);
    verificarObjetos();
  }
  requestAnimationFrame(loop);
}

// Retorna true se dois retângulos (a e b) se sobrepõem
function colide(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
         a.y < b.y + b.h && a.y + a.h > b.y;
}

// Movimento com gravidade e colisão
function mover(dt) {
  // 1) Direção horizontal
  let dx = 0;
  if (teclas['arrowleft']  || teclas['a']) dx -= 1;
  if (teclas['arrowright'] || teclas['d']) dx += 1;

  // 2) Pulo: só se estiver apoiado em algo
    // 2) Pulo: só se estiver apoiado em algo
  const querPular = teclas[' '] || teclas['arrowup'] || teclas['w'];
  if (querPular && jogador.noChao) {
    jogador.vy = -FORCA_PULO;   // negativo = para cima
    jogador.noChao = false;
    sons.pulo();                // ← NOVO
  }

  // 3) Gravidade: a velocidade vertical aumenta o tempo todo
  jogador.vy += GRAVIDADE * dt;

  // 4) Move na horizontal e corrige colisões laterais
  jogador.x += dx * VELOCIDADE * dt;
  jogador.x = Math.max(0, Math.min(jogador.x, cenario.clientWidth - jogador.w));
  plataformas.forEach(p => {
    if (colide(jogador, p)) {
      if (dx > 0) jogador.x = p.x - jogador.w;       // bateu andando para a direita
      else if (dx < 0) jogador.x = p.x + p.w;        // bateu andando para a esquerda
    }
  });

  // 5) Move na vertical e corrige colisões em cima/embaixo
  jogador.y += jogador.vy * dt;
  jogador.noChao = false;
  plataformas.forEach(p => {
    if (colide(jogador, p)) {
      if (jogador.vy > 0) {            // caindo: pousa em cima
        jogador.y = p.y - jogador.h;
        jogador.vy = 0;
        jogador.noChao = true;
      } else if (jogador.vy < 0) {     // subindo: bate a cabeça embaixo
        jogador.y = p.y + p.h;
        jogador.vy = 0;
      }
    }
  });

  // 6) Animação: escolhe o quadro do sprite
  if (dx !== 0) jogador.dir = dx;
  if (dx === 0) jogador.tempoAnim = 0;   // parado: reinicia o ciclo
  else jogador.tempoAnim += dt;
  let quadro = QUADRO_PARADO;
  if (!jogador.noChao) quadro = QUADRO_PULO;
  else if (dx !== 0) quadro = QUADROS_ANDANDO[Math.floor(jogador.tempoAnim * 7) % QUADROS_ANDANDO.length];
  personagem.style.backgroundPositionX = (-quadro * LARGURA_JOGADOR) + 'px';
  personagem.style.transform = jogador.dir < 0 ? 'scaleX(-1)' : 'none';   // vira para a esquerda

  // 7) Desenha na tela
  personagem.style.left = jogador.x + 'px';
  personagem.style.top  = jogador.y + 'px';
}

// Vê o que está perto (equipamentos e porta), faz brilhar e atualiza a dica
function verificarObjetos() {
  objetoPerto = null;
  const m = 16;   // margem de alcance em pixels
  const area = { x: jogador.x - m, y: jogador.y - m, w: jogador.w + 2 * m, h: jogador.h + 2 * m };

  objetos.forEach(o => {
    const perto = colide(area, o);
    o.el.classList.toggle('perto', perto);
    if (perto) objetoPerto = o;
  });

  // A porta só abre quando todos os equipamentos do cenário foram recuperados
  const portaAberta = recuperados === objetos.length;
  portaPerto = colide(area, porta);
  porta.el.classList.toggle('trancada', !portaAberta);
  porta.el.classList.toggle('perto', portaPerto && portaAberta);

  if (objetoPerto && !objetoPerto.el.classList.contains('feito')) dica.textContent = 'Aperte E para examinar';
  else if (portaPerto && portaAberta) dica.textContent = 'Aperte E para avançar';
  else if (portaPerto) dica.textContent = 'Recupere tudo para abrir a porta';
  else if (portaAberta) dica.textContent = 'Porta liberada! →';
  else dica.textContent = '← → andar | ESPAÇO pular';
}

// ===== 4. PAINEL DE DESAFIO =====
const painel      = document.getElementById('painel');
const elTitulo    = document.getElementById('painel-titulo');
const elEnunciado = document.getElementById('painel-enunciado');
const elOpcoes    = document.getElementById('painel-opcoes');
const elFeedback  = document.getElementById('painel-feedback');
const botaoFechar = document.getElementById('painel-fechar');

// Embaralha a lista, para a resposta certa mudar de posição
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function definirFeedback(texto, classe = '') {
  elFeedback.textContent = texto;
  elFeedback.className = classe;
}

// Mostra no painel a pergunta atual do equipamento aberto
function mostrarPergunta() {
  const o = objetoAtual;
  const total = o.desafio.perguntas.length;
  const p = o.desafio.perguntas[o.etapa];

  elTitulo.textContent = o.desafio.titulo + ' (' + (o.etapa + 1) + '/' + total + ')';
  elEnunciado.textContent = p.enunciado;
  definirFeedback('Escolha uma resposta.');
  elOpcoes.innerHTML = '';

  const opcoes = embaralhar(p.opcoes.map((texto, i) => ({ texto, certa: i === p.correta })));
  opcoes.forEach(op => {
    const b = document.createElement('button');
    b.textContent = op.texto;
    b.addEventListener('click', () => responder(op, b));
    elOpcoes.appendChild(b);
  });
}

// Ação ao apertar E em um equipamento: abre o desafio
function interagir(o) {
  if (o.el.classList.contains('feito')) return;

  objetoAtual = o;
  painelAberto = true;
  Object.keys(teclas).forEach(k => teclas[k] = false);   // para o personagem de andar sozinho
  personagem.style.backgroundPositionX = (-QUADRO_PARADO * LARGURA_JOGADOR) + 'px';   // quadro "parado" enquanto o painel está aberto

  botaoFechar.style.display = '';   // garante que o botão FECHAR aparece
  mostrarPergunta();
  painel.classList.remove('oculto');
}

// Confere a resposta escolhida
function responder(op, botao) {
  const o = objetoAtual;
  const total = o.desafio.perguntas.length;
  const p = o.desafio.perguntas[o.etapa];

  if (op.certa) {
    botao.classList.add('certa');
    sons.acerto();                               // ← NOVO
    elOpcoes.querySelectorAll('button').forEach(b => b.disabled = true);

    // Pontos: quanto menos erros nesta pergunta, mais pontos
    const ganho = PONTOS_POR_TENTATIVA[Math.min(o.errosAtual, PONTOS_POR_TENTATIVA.length - 1)];
    pontos += ganho;
    if (o.errosAtual === 0) acertosPrimeira++;
    o.errosAtual = 0;
    atualizarPlacar();

    o.etapa++;
    const terminou = o.etapa >= total;

    if (terminou) {                              // última pergunta: equipamento recuperado
      o.el.classList.add('feito');
      recuperados++;
      contador.textContent = recuperados;
      sons.recuperado();                         // ← NOVO
    }

    definirFeedback('Correto! +' + ganho + ' pontos. ' + p.explicacao + (terminou ? ' Equipamento recuperado!' : ''), 'ok');

    const proximo = document.createElement('button');
    proximo.className = 'proximo';
    proximo.textContent = terminou ? 'CONCLUIR ✔' : 'PRÓXIMA ▶';
    proximo.addEventListener('click', () => (terminou ? fecharPainel() : mostrarPergunta()));
    elOpcoes.appendChild(proximo);
  } else {
    botao.classList.add('errada');
    botao.disabled = true;
    o.errosAtual++;
    totalErros++;
    vidas--;
    sons.erro();                                 // ← NOVO
    atualizarPlacar();

    if (vidas <= 0) {
      semVidas();
      return;
    }
    definirFeedback('Ainda não. Você perdeu 1 vida (restam ' + vidas + '). Dica: ' + p.dica);
  }
}

function fecharPainel() {
  painel.classList.add('oculto');
  painelAberto = false;
  objetoAtual = null;

  // Se o painel estava mostrando "Sem vidas", recomeça o cenário
  if (fimDeVidas) {
    fimDeVidas = false;
    reiniciarCenario();
  }
}

// Atualiza vidas e pontos na barra superior
function atualizarPlacar() {
  const v = Math.max(vidas, 0);
  elVidas.textContent = '♥'.repeat(v) + '♡'.repeat(VIDAS_POR_CENARIO - v);
  elPontos.textContent = pontos;
}

// Mostra no painel que as vidas acabaram
function semVidas() {
  sons.semVidas();                               // ← NOVO
  fimDeVidas = true;
  elTitulo.textContent = '💀 Sem vidas!';
  elEnunciado.textContent = 'Os sistemas falharam. Revise as dicas e tente este cenário de novo. Os pontos dele voltam ao valor de antes.';
  elOpcoes.innerHTML = '';
  definirFeedback('');
  botaoFechar.style.display = 'none';

  const b = document.createElement('button');
  b.textContent = 'TENTAR DE NOVO ↺';
  b.addEventListener('click', fecharPainel);
  elOpcoes.appendChild(b);
}

// Volta o placar ao que era no início do cenário e monta o cenário de novo
function reiniciarCenario() {
  pontos = salvo.pontos;
  acertosPrimeira = salvo.acertosPrimeira;
  totalErros = salvo.totalErros;
  montarCenario();
}

// Preenche o resumo da tela final
function mostrarResumoFinal() {
  const pct = Math.round((acertosPrimeira / TOTAL_PERGUNTAS) * 100);
  let mensagem;
  if (pct >= 85) mensagem = 'Mestre do pH! Domínio impressionante.';
  else if (pct >= 60) mensagem = 'Ótimo trabalho! Revise as dicas dos erros para chegar ao topo.';
  else mensagem = 'Missão cumprida! Jogue de novo para melhorar sua pontuação.';

  document.getElementById('resumo-final').innerHTML =
    'Acertou ' + acertosPrimeira + ' de ' + TOTAL_PERGUNTAS + ' de primeira (' + pct + '%)<br>' +
    'Pontos: ' + pontos + ' de ' + (TOTAL_PERGUNTAS * PONTOS_POR_TENTATIVA[0]) + '<br>' +
    'Erros: ' + totalErros + '<br>' + mensagem;
}

// ===== 5. EVENTOS =====
document.getElementById('btn-iniciar').addEventListener('click', () => {
  mostrarTela('tela-introducao');
  digitarTexto(document.getElementById('texto-historia'), historia);
});

document.getElementById('btn-continuar').addEventListener('click', iniciarLaboratorio);
document.getElementById('btn-reiniciar').addEventListener('click', iniciarLaboratorio);
document.getElementById('painel-fechar').addEventListener('click', fecharPainel);

document.addEventListener('keydown', (e) => {
  const tecla = e.key.toLowerCase();

  if (tecla === 'm' && !e.repeat) {
    somLigado = !somLigado;
    dica.textContent = somLigado ? 'Som ligado' : 'Som desligado (M)';
  }

  // Com o painel aberto, só o ESC é tratado pelo jogo
  if (painelAberto) {
    if (tecla === 'escape') fecharPainel();
    return;
  }

  teclas[tecla] = true;
  // Impede que setas e espaço rolem a página
  if (tecla.startsWith('arrow') || tecla === ' ') e.preventDefault();

  if (tecla === 'e' && !e.repeat && jogando) {
    if (objetoPerto && !objetoPerto.el.classList.contains('feito')) {
      interagir(objetoPerto);
    } else if (portaPerto && recuperados === objetos.length) {
      avancarCenario();
    }
  }
    // TESTE: tecla N pula para o próximo cenário. Apague estas 3 linhas antes de mostrar aos alunos.
  if (tecla === 'n' && !e.repeat && jogando) {
    avancarCenario();
  }
});

document.addEventListener('keyup', (e) => {
  teclas[e.key.toLowerCase()] = false;
});

// ===== 6. INÍCIO =====
criarEscalaPH('escala-ph');
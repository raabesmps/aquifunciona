# Pico de TBT na primeira medição do Lighthouse (issue #20)

## Conclusão

O pico aparece só na primeira medição de uma máquina de CI recém-ligada. Nas tarefas longas, o relógio corre muito mais que a CPU: a thread principal está **esperando**, não executando código da página. O Lighthouse simula um aparelho lento multiplicando essas durações por quatro, e a espera vira TBT.

O `companion.js` não é a causa: o pico continua com ele bloqueado.

**Não está determinado** qual recurso da máquina está sendo esperado (disco, fontes do sistema, carga do navegador). Nada foi alterado em limites, tentativas, número de medições ou descarte de resultados.

## 1. Histórico do CI

31 execuções do job `lighthouse` com relatórios guardados, 252 medições. Método simulado, CPU 4x, Lighthouse 13.9.0.

| Posição da medição no job | n | TBT mediano | Acima de 50 ms |
|---|---|---|---|
| Primeira | 21 | 28 ms | 9 |
| Demais | 231 | 0 ms | 0 |

As posições 2 e 3 medem a mesma URL (`/`) da posição 1. Na primeira, estilo/layout, leitura do HTML e execução de script custam cerca do dobro das seguintes (mediana das razões: 2,24, 2,05 e 2,10), com `benchmarkIndex` parecido (0,93).

## 2. Experimento controlado

Branch `investiga/tbt`, workflow `investiga-tbt.yml`, execução `53010658034`: 4 braços, 15 máquinas novas por braço, duas medições de `/` em cada. A primeira salva o trace.

| Braço | 1ª medição: n | TBT mediano | p90 | máx. | > 200 ms | 2ª medição: máx. |
|---|---|---|---|---|---|---|
| Como o CI mede hoje | 14 | 163 | 370 | 570 | 4 | 14 |
| Chrome aberto antes | 12 | 26 | 130 | 218 | 1 | 15 |
| Lighthouse numa página vazia antes | 15 | 33 | 391 | 1018 | 4 | 12 |
| Com `companion.js` bloqueado | 14 | 84 | 608 | 648 | 4 | 13 |

Cinco dos 60 jobs falharam na primeira medição com `NO_NAVSTART` (o Lighthouse não gravou o trace): 1 no braço atual, 3 com o Chrome aberto antes, 1 sem o `companion.js`. Ficam fora das estatísticas por não terem número.

## 3. Traces

Tempo observado, sem a multiplicação da simulação, na tarefa mais longa da thread principal:

| Primeiras medições | n | Duração (relógio) | CPU |
|---|---|---|---|
| TBT acima de 200 ms | 13 | 169 ms | 24 ms |
| TBT até 50 ms | 30 | 51 ms | 21 ms |

Nos casos piores, o tempo está em `UpdateLayoutTree` e `v8.evaluateModule` (exemplo: 383 ms de relógio para 25 ms de CPU).

## Limitações

- Amostra de 12 a 15 por braço, numa única janela de horário e numa única imagem (`ubuntu-24.04`). As diferenças entre os braços aquecidos não são conclusivas.
- Os traces vêm só da primeira medição.
- Não há dado de campo: isto é medição de laboratório e não diz como a página se comporta no aparelho de quem visita.

## Risco residual

O porteiro usa a mediana de três medições e só a primeira é fria, então o pico não decide o resultado. O relatório continua mostrando o número alto na primeira.

Se for desejado reduzir o ruído, abrir o Chrome antes de medir baixou a mediana da primeira medição de 163 para 26 ms, sem eliminar os picos. É mudança no ambiente de medição e depende de decisão.

Os traces e os scripts de análise estão nos artefatos da execução (30 dias) e numa cópia local fora do repositório.

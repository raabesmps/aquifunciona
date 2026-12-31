import type { Certificate, Education } from './types'

export const education: readonly Education[] = [
  {
    id: 'anhembi',
    course: { pt: 'Engenharia de Software', en: 'Software Engineering' },
    institution: 'Anhembi Morumbi',
    // atualizar em fevereiro de 2027: "início em" deixa de valer quando o curso começa
    start: '2027-02',
  },
  {
    id: 'ifsp',
    course: {
      pt: 'Tecnologia em Análise de Sistemas de Computação',
      en: 'Computer Systems Analysis (technology degree)',
    },
    institution: 'IFSP',
    start: '2015-02',
    end: '2017-02',
  },
]

const same = (name: string) => ({ pt: name, en: name })

export const certificates: readonly Certificate[] = [
  {
    id: 'node',
    name: same('Jornada Para o Futuro - Node.js'),
    issuer: same('DIO'),
    year: 2026,
  },
  {
    id: 'sql-server',
    name: { pt: 'Análise de Dados com SQL Server', en: 'Data Analysis with SQL Server' },
    issuer: same('LinkedIn Learning Community'),
    year: 2026,
  },
  {
    id: 'cloud-security',
    name: { pt: 'Segurança na Nuvem', en: 'Cloud Security' },
    issuer: {
      pt: 'IBSEC · Instituto Brasileiro de Cibersegurança',
      en: 'IBSEC · Brazilian Institute of Cybersecurity',
    },
    year: 2026,
  },
  {
    id: 'english',
    name: { pt: 'Inglês C2 · EF SET 73/100', en: 'English C2 · EF SET 73/100' },
    issuer: same('EF SET English Certificate'),
    year: 2026,
  },
  {
    id: 'databases',
    name: { pt: 'Banco de Dados', en: 'Databases' },
    issuer: same('Softblue'),
    year: 2024,
  },
]

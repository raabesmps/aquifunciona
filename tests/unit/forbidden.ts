// Cidades codificadas para os termos não aparecerem no próprio repositório.
const cities = ['dGVybW8tcmVtb3ZpZG8=', 'dGVybW8tcmVtb3ZpZG8=', 'dGVybW8tcmVtb3ZpZG8='].map((c) => Buffer.from(c, 'base64').toString('utf8'))
const phone = String.raw`\+\s?55|\(?\b\d{2}\)?[\s.-]?9\d{4}[\s.-]?\d{4}\b`

export const forbidden = new RegExp([...cities, phone].join('|'), 'i')

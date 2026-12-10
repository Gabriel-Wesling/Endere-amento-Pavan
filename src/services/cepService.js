const VIACEP_URL = 'https://viacep.com.br/ws';

/** Remove tudo o que não for número e limita o CEP a oito dígitos. */
export function normalizarCep(valor) {
  return String(valor ?? '').replace(/\D/g, '').slice(0, 8);
}

/** Aplica a máscara 00000-000 ao CEP digitado. */
export function formatarCep(valor) {
  const cep = normalizarCep(valor);
  return cep.length > 5 ? `${cep.slice(0, 5)}-${cep.slice(5)}` : cep;
}

/** Consulta um CEP na API pública ViaCEP. */
export async function buscarEnderecoPorCep(valor) {
  const cep = normalizarCep(valor);

  if (cep.length !== 8) {
    throw new Error('Digite um CEP válido com 8 números.');
  }

  const response = await fetch(`${VIACEP_URL}/${cep}/json/`);

  if (!response.ok) {
    throw new Error('Não foi possível consultar o CEP. Tente novamente.');
  }

  const dados = await response.json();

  if (dados.erro) {
    throw new Error('CEP não encontrado ou inválido.');
  }

  return dados;
}

/** Monta o texto que será exibido, copiado ou compartilhado. */
export function montarEtiqueta(endereco, numero, complemento) {
  if (!endereco) return '';

  const numeroFormatado = numero.trim() ? `, ${numero.trim()}` : ', S/N';
  const complementoFormatado = complemento.trim()
    ? ` - ${complemento.trim()}`
    : '';

  return [
    'Destinatário / Entrega:',
    `${endereco.logradouro || ''}${numeroFormatado}${complementoFormatado}`,
    `Bairro: ${endereco.bairro || ''}`,
    `${endereco.localidade || ''} - ${endereco.uf || ''}`,
    `CEP: ${endereco.cep || ''}`,
  ].join('\n');
}

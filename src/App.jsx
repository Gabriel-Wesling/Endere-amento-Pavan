import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import BuscaCep from './components/BuscaCep.jsx';
import ResultadoEtiqueta from './components/ResultadoEtiqueta.jsx';
import Historico from './components/Historico.jsx';
import EspacoPublicidade from './components/EspacoPublicidade.jsx';
import Instrucoes from './components/Instrucoes.jsx';
import Footer from './components/Footer.jsx';
import {
  buscarEnderecoPorCep,
  formatarCep,
  montarEtiqueta,
  normalizarCep,
} from './services/cepService.js';

const STORAGE_KEY = 'cepHistorico';
const MAX_HISTORICO = 5;

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [numero, setNumero] = useState('');
  const [complemento, setComplemento] = useState('');
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [copiaConcluida, setCopiaConcluida] = useState(false);

  const etiqueta = useMemo(
    () => montarEtiqueta(endereco, numero, complemento),
    [endereco, numero, complemento],
  );

  // Recupera o histórico salvo no navegador quando a aplicação é inicializada.
  useEffect(() => {
    try {
      const historicoSalvo = localStorage.getItem(STORAGE_KEY);
      if (!historicoSalvo) return;

      const dados = JSON.parse(historicoSalvo);
      if (Array.isArray(dados)) {
        setHistorico(
          dados
            .filter((item) => typeof item === 'string')
            .slice(0, MAX_HISTORICO),
        );
      }
    } catch {
      // Um conteúdo inválido ou bloqueado no armazenamento não impede o uso do app.
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Alguns navegadores podem bloquear completamente o acesso ao LocalStorage.
      }
    }
  }, []);

  // Mostra o retorno da cópia por dois segundos e limpa o temporizador ao sair.
  useEffect(() => {
    if (!copiaConcluida) return undefined;

    const timeoutId = window.setTimeout(() => {
      setCopiaConcluida(false);
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [copiaConcluida]);

  async function processarBusca(valor = cep) {
    const cepNormalizado = normalizarCep(valor);
    setCep(formatarCep(valor));

    if (cepNormalizado.length !== 8) {
      setErro('CEP não encontrado ou inválido.');
      return;
    }

    setErro('');
    setCarregando(true);
    setEndereco(null);
    setCopiaConcluida(false);

    try {
      const dados = await buscarEnderecoPorCep(cepNormalizado);
      setEndereco(dados);
      setNumero('');
      setComplemento('');

      const novoHistorico = [
        dados.cep,
        ...historico.filter((item) => normalizarCep(item) !== cepNormalizado),
      ].slice(0, MAX_HISTORICO);

      setHistorico(novoHistorico);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(novoHistorico));
      } catch {
        // A consulta continua funcionando mesmo quando o navegador bloqueia o armazenamento.
      }
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível buscar o CEP.');
    } finally {
      setCarregando(false);
    }
  }

  function handleCepChange(valor) {
    setCep(formatarCep(valor));
    if (erro) setErro('');
  }

  async function copiarEtiqueta() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('A função de copiar não está disponível neste navegador.');
      }

      await navigator.clipboard.writeText(etiqueta);
      setCopiaConcluida(true);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Falha ao copiar texto.');
    }
  }

  async function compartilharEtiqueta() {
    if (!navigator.share) {
      window.alert('Seu navegador não suporta compartilhamento nativo.');
      return;
    }

    try {
      await navigator.share({
        title: 'Endereço de Entrega',
        text: etiqueta,
      });
    } catch (error) {
      // O usuário pode fechar a janela de compartilhamento; isso não é uma falha.
      if (error instanceof Error && error.name !== 'AbortError') {
        window.alert('Não foi possível compartilhar o endereço.');
      }
    }
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="layout-grid">
        <section className="tool-card" aria-label="Ferramenta de consulta de CEP">
          <BuscaCep
            cep={cep}
            carregando={carregando}
            erro={erro}
            onCepChange={handleCepChange}
            onBuscar={() => processarBusca()}
          />

          {endereco && (
            <ResultadoEtiqueta
              enderecoFormatado={etiqueta}
              numero={numero}
              complemento={complemento}
              copiaConcluida={copiaConcluida}
              onNumeroChange={setNumero}
              onComplementoChange={setComplemento}
              onCopiar={copiarEtiqueta}
              onCompartilhar={compartilharEtiqueta}
            />
          )}

          <Historico itens={historico} onSelecionar={processarBusca} />
        </section>

        <EspacoPublicidade />
      </main>

      <Instrucoes />
      <Footer />
    </div>
  );
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error('SC Lanches render error:', error);
  }
  render() {
    if (this.state.error) {
      return <main style={{maxWidth:680,margin:'12vh auto',padding:28,fontFamily:'Arial,sans-serif',color:'#14233c',background:'#fff',borderRadius:18,boxShadow:'0 12px 40px #14233c18'}}>
        <h1 style={{fontSize:26}}>Não foi possível abrir a loja</h1>
        <p>O aplicativo encontrou um erro ao iniciar. Atualize a página; se continuar, envie esta mensagem ao suporte:</p>
        <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',padding:14,background:'#f2f5fa',borderRadius:10}}>{String(this.state.error?.message || this.state.error)}</pre>
        <button onClick={() => location.reload()} style={{padding:'12px 18px',background:'#1769e0',color:'#fff',border:0,borderRadius:9}}>Recarregar página</button>
      </main>;
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  try {
    createRoot(rootElement).render(<React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>);
  } catch (error) {
    console.error('SC Lanches startup error:', error);
    rootElement.innerHTML = '<main style="max-width:680px;margin:12vh auto;padding:28px;font-family:Arial,sans-serif;background:white;border-radius:18px;color:#14233c"><h1>Não foi possível iniciar a loja</h1><p>Atualize a página. Se o erro continuar, envie uma captura desta tela.</p></main>';
  }
}
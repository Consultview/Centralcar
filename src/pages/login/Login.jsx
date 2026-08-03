import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase/SupabaseClient';
import logoImg from '../../assets/LogoBlack.jpg'; // Importação da imagem de logo localizada em assets
import './login.css';

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [lockMessage, setLockMessage] = useState('');

  const getDeviceKey = () => {
    let token = localStorage.getItem('cc_device_token');
    if (!token) {
      token = 'dev_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('cc_device_token', token);
    }
    return token;
  };

  useEffect(() => { checkLockout(); }, []);

  const checkLockout = () => {
    const deviceId = getDeviceKey();
    const lockUntil = localStorage.getItem(`cc_lock_until_${deviceId}`);
    if (lockUntil) {
      const remaining = new Date(lockUntil).getTime() - new Date().getTime();
      if (remaining > 0) {
        setLockMessage(`Bloqueado. Tente em ${Math.ceil(remaining / 60000)} min.`);
        return true;
      }
      localStorage.removeItem(`cc_lock_until_${deviceId}`);
      setLockMessage('');
    }
    return false;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (checkLockout()) return;
    setLoading(true);

    try {
      // 1. Validação de Usuário via RPC
      const { data: users, error: rpcError } = await supabase.rpc('login_seguro', {
        email_input: email,
        senha_input: senha
      });

      const user = Array.isArray(users) && users.length > 0 ? users[0] : null;

      if (rpcError || !user || !user.id) {
        handleFailure();
        return;
      }

      // 2. SUCESSO: Limpa bloqueios localmente
      const deviceId = getDeviceKey();
      localStorage.removeItem(`cc_attempts_${deviceId}`);
      localStorage.removeItem(`cc_lock_until_${deviceId}`);

      // 3. ESTRUTURA DA SESSÃO DIRETA
      const sessionData = {
        id: user.id,
        nome: user.nome,
        email: user.email,
        perfil: user.perfil,
        login_at: new Date().toISOString()
      };

      // 4. ATUALIZA ESTADO GLOBAL E STORAGE
      localStorage.setItem('centralcar_session', JSON.stringify(sessionData));
      if (setUser) setUser(sessionData);

      navigate('/dashboard');

    } catch (err) {
      console.error('Erro no Login:', err);
      alert('Erro na conexão com o banco de dados.');
    } finally {
      setLoading(false);
    }
  };

  const handleFailure = () => {
    const deviceId = getDeviceKey();
    const attemptKey = `cc_attempts_${deviceId}`;
    let attempts = parseInt(localStorage.getItem(attemptKey) || '0') + 1;
    localStorage.setItem(attemptKey, attempts);

    if (attempts >= 5) {
      const until = new Date(new Date().getTime() + 10 * 60000).toISOString();
      localStorage.setItem(`cc_lock_until_${deviceId}`, until);
      setLockMessage(`Muitas tentativas. Bloqueado por 10 minutos.`);
    } else {
      alert(`E-mail ou senha incorretos! Tentativa ${attempts} de 5.`);
    }
    setLoading(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-content">
        <header className="auth-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* LOGO BLACK INSERIDA ACIMA DO TÍTULO */}
          <img 
            src={logoImg} 
            alt="Central Car Logo" 
            style={{ width: '120px', height: 'auto', marginBottom: '15px', borderRadius: '8px' }} 
          />
          
          <div className="logo-full" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            Central<span>Car</span>
          </div>
          <p className="brand-tagline">ERP de Gestão Automotiva Integrada</p>
        </header>

        <div className="auth-card">
          {lockMessage && (
            <div className="lock-alert" style={{ color: '#d32f2f', background: '#ffebee', padding: '10px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center', fontWeight: 'bold' }}>
              {lockMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-field">
              <label>E-mail Corporativo</label>
              <input type="email" placeholder="nome@centralcar.com" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={!!lockMessage} />
            </div>

            <div className="form-field">
              <div className="field-header">
                <label>Senha</label>
                <a href="#forgot" className="text-link">Esqueceu a senha?</a>
              </div>
              <input type="password" placeholder="••••••••" value={senha} onChange={(e) => setSenha(e.target.value)} required disabled={!!lockMessage} />
            </div>

            <button type="submit" className="btn-main" disabled={loading || !!lockMessage}>
              {loading ? "Processando..." : "Entrar no Sistema"}
            </button>
          </form>

          <div className="divider"><span>ou</span></div>
          <button type="button" className="btn-google" disabled={!!lockMessage}>Continuar com Google</button>
        </div>
      </div>
    </div>
  );
}


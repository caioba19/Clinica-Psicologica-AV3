import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useTheme } from '../../context/ThemeContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const account = await login(email.trim(), password);
      showToast(`Bem-vindo(a), ${account.name}!`, 'success');
      navigate(account.perfil === 'paciente' ? '/paciente/portal' : account.perfil === 'administrador' ? '/admin/usuarios' : '/dashboard');
    } catch (error: any) {
      showToast(error.message || 'Não foi possível entrar. Confira o e-mail e a senha.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handlePreencherDemo = () => {
    setEmail('dra.sofia@psicomanager.com.br');
    setPassword('123456');
    showToast('Credenciais de demonstração preenchidas!', 'info');
  };

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: isDark ? '#12181b' : '#FFFFFF',
        fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Top Navbar Institucional */}
      <header
        style={{
          borderBottom: isDark ? '1px solid #2b393f' : '1px solid rgba(0, 0, 0, 0.08)',
          backgroundColor: isDark ? '#0f1c21' : '#FFFFFF',
          padding: '14px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              color: isDark ? '#ffffff' : '#173f4b'
            }}
          >
            <img
              src="/logo-icon.png"
              alt="PsicoManager Logo"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                objectFit: 'cover',
                boxShadow: '0 4px 12px rgba(44, 95, 110, 0.2)'
              }}
            />
            <span style={{ fontSize: '19px', fontWeight: 800, color: isDark ? '#ffffff' : '#173f4b' }}>
              Psico<span style={{ color: '#5cb8a8' }}>Manager</span>
            </span>
          </Link>

          <nav className="d-none d-md-flex align-items-center gap-4" style={{ fontSize: '13.5px', fontWeight: 600 }}>
            <Link to="/como-funciona" style={{ color: isDark ? '#9cb1b8' : '#5f6f75', textDecoration: 'none' }}>
              Como funciona
            </Link>
            <Link to="/para-psicologos" style={{ color: isDark ? '#9cb1b8' : '#5f6f75', textDecoration: 'none' }}>
              Para psicólogos
            </Link>
            <Link to="/para-empresas" style={{ color: isDark ? '#9cb1b8' : '#5f6f75', textDecoration: 'none' }}>
              Para empresas
            </Link>
            <Link to="/blog" style={{ color: isDark ? '#9cb1b8' : '#5f6f75', textDecoration: 'none' }}>
              Blog
            </Link>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              background: isDark ? '#1b2428' : '#fff',
              border: isDark ? '1px solid #3d515a' : '1px solid #e3eaed',
              borderRadius: '8px',
              padding: '7px 14px',
              cursor: 'pointer',
              color: isDark ? '#b8e3dc' : '#2c5f6e',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 600
            }}
            title={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
            aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            <i className={`bi bi-${isDark ? 'sun-fill text-warning' : 'moon-stars-fill'}`}></i>
            <span className="d-none d-sm-inline">{isDark ? 'Tema Claro' : 'Tema Escuro'}</span>
          </button>
          <Link
            to="/como-funciona"
            className="d-none d-sm-inline-flex"
            style={{
              border: isDark ? '1px solid #3d515a' : '1px solid #e3eaed',
              backgroundColor: isDark ? '#1b2428' : '#fff',
              color: isDark ? '#b8e3dc' : '#2c5f6e',
              borderRadius: '8px',
              padding: '7px 16px',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Conhecer Plataforma
          </Link>
          <Link
            to="/"
            style={{
              backgroundColor: '#5cb8a8',
              border: 'none',
              color: '#12343c',
              borderRadius: '8px',
              padding: '7px 20px',
              fontSize: '13px',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Voltar ao Início
          </Link>
        </div>
      </header>

      {/* Main Split Layout */}
      <div style={{ flex: 1, display: 'flex', minHeight: 'calc(100vh - 65px)' }} className="flex-column flex-lg-row">
        {/* Painel Esquerdo: Verde Petróleo Profundo (#173f4b) */}
        <div
          className="login-intro-panel"
          style={{
            flex: '1.1',
            backgroundColor: '#173f4b',
            backgroundImage: 'radial-gradient(circle at top right, rgba(92, 184, 168, 0.18) 0%, transparent 65%), radial-gradient(circle at bottom left, rgba(44, 95, 110, 0.3) 0%, transparent 70%)',
            color: '#FFFFFF',
            padding: '48px 56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Top Logo / Badge */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <img
                src="/logo-icon.png"
                alt="PsicoManager Logo"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  objectFit: 'cover',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                }}
              />
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: '#fff' }}>PsicoManager</h2>
                <span style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Gestão Psicológica Integrada
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(92, 184, 168, 0.16)',
                border: '1px solid rgba(92, 184, 168, 0.3)',
                padding: '5px 14px',
                borderRadius: '20px',
                fontSize: '12px',
                color: '#b8e3dc',
                fontWeight: 600,
                marginBottom: '24px'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#5cb8a8' }}></span>
              Plataforma Profissional • CFP & LGPD
            </div>

            <h1
              style={{
                fontSize: '34px',
                fontWeight: 700,
                lineHeight: 1.25,
                color: '#FFFFFF',
                fontFamily: 'Playfair Display, Georgia, serif',
                marginBottom: '16px',
                maxWidth: '480px'
              }}
            >
              Cuide de quem <br />
              cuida <em>das pessoas</em>.
            </h1>

            <p
              style={{
                fontSize: '14.5px',
                color: 'rgba(255, 255, 255, 0.72)',
                lineHeight: 1.7,
                maxWidth: '460px',
                marginBottom: '32px'
              }}
            >
              Gerencie sua clínica com agilidade — pacientes, agenda inteligente, prontuários eletrônicos protegidos e financeiro em um só lugar, de qualquer dispositivo.
            </p>

            {/* Checklist de Recursos */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13.5px', color: 'rgba(255,255,255,0.85)' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: 'rgba(92,184,168,0.18)', color: '#5cb8a8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="bi bi-shield-check"></i>
                </div>
                <span>Dados protegidos com criptografia AES-256</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13.5px', color: 'rgba(255,255,255,0.85)' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: 'rgba(92,184,168,0.18)', color: '#5cb8a8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="bi bi-phone"></i>
                </div>
                <span>Acesso mobile, tablet e desktop</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13.5px', color: 'rgba(255,255,255,0.85)' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: 'rgba(92,184,168,0.18)', color: '#5cb8a8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="bi bi-calendar3"></i>
                </div>
                <span>Agenda inteligente com lembretes automáticos</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13.5px', color: 'rgba(255,255,255,0.85)' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: 'rgba(92,184,168,0.18)', color: '#5cb8a8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <span>Relatórios financeiros e estatísticas clínicas</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.45)', marginTop: '40px' }}>
            © 2026 PsicoManager • Todos os direitos reservados.
          </div>
        </div>

        {/* Painel Direito: Formulário de Login */}
        <div
          style={{
            flex: '1',
            backgroundColor: isDark ? '#12181b' : '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 36px'
          }}
        >
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <div style={{ marginBottom: '28px' }}>
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: isDark ? '#FFFFFF' : '#17262b',
                  marginBottom: '6px',
                  fontFamily: 'Playfair Display, Georgia, serif'
                }}
              >
                Bem-vindo de volta
              </h2>
              <p style={{ fontSize: '13.5px', color: isDark ? '#9cb1b8' : '#5f6f75', margin: 0 }}>
                Faça login para acessar o sistema
              </p>
            </div>

            <form onSubmit={handleLogin}>
              {/* Campo E-mail / Identificador */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: isDark ? '#e6edf0' : '#17262b', marginBottom: '6px' }}>
                  E-mail
                </label>
                <div
                  className="login-input-field"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: isDark ? '1.5px solid #3d515a' : '1.5px solid #e3eaed',
                    borderRadius: '8px',
                    backgroundColor: isDark ? '#1b2428' : '#ffffff',
                    height: '44px',
                    padding: '0 12px'
                  }}
                >
                  <i className="bi bi-envelope text-muted" style={{ marginRight: '10px', fontSize: '16px', display: 'flex', alignItems: 'center' }}></i>
                  <input
                    type="text"
                    className="bg-transparent"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      backgroundColor: 'transparent',
                      fontSize: '14px',
                      color: isDark ? '#ffffff' : '#17262b',
                      padding: 0,
                      WebkitTextFillColor: isDark ? '#ffffff' : '#17262b'
                    }}
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: isDark ? '#e6edf0' : '#17262b', marginBottom: '6px' }}>
                  Senha
                </label>
                <div
                  className="login-input-field"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: isDark ? '1.5px solid #3d515a' : '1.5px solid #e3eaed',
                    borderRadius: '8px',
                    backgroundColor: isDark ? '#1b2428' : '#ffffff',
                    height: '44px',
                    padding: '0 12px'
                  }}
                >
                  <i className="bi bi-lock text-muted" style={{ marginRight: '10px', fontSize: '16px', display: 'flex', alignItems: 'center' }}></i>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="bg-transparent"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      backgroundColor: 'transparent',
                      fontSize: '14px',
                      color: isDark ? '#ffffff' : '#17262b',
                      padding: 0,
                      WebkitTextFillColor: isDark ? '#ffffff' : '#17262b'
                    }}
                  />
                  <button
                    type="button"
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#8a989d',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      outline: 'none'
                    }}
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                  >
                    <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`} style={{ fontSize: '16px' }}></i>
                  </button>
                </div>
              </div>

              {/* Lembrar-me & Esqueci minha senha */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: isDark ? '#9cb1b8' : '#5f6f75', cursor: 'pointer', margin: 0 }}>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    style={{ marginTop: 0 }}
                  />
                  Lembrar-me
                </label>

                <Link
                  to="/recuperar-senha"
                  style={{ fontSize: '13px', color: isDark ? '#5cb8a8' : '#2c5f6e', fontWeight: 600, textDecoration: 'none' }}
                >
                  Esqueci minha senha
                </Link>
              </div>

              {/* Botão Entrar no Sistema */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  backgroundColor: '#2c5f6e',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '14.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(44, 95, 110, 0.25)',
                  transition: 'background-color 0.2s, transform 0.1s'
                }}
              >
                {loading ? (
                  <span>Acessando...</span>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-in-right"></i>
                    <span>Entrar no sistema</span>
                  </>
                )}
              </button>
            </form>

            {/* Caixa de Acesso Demonstração */}
            <div
              style={{
                marginTop: '24px',
                padding: '14px 16px',
                backgroundColor: isDark ? '#1b2428' : '#f5f7f8',
                borderRadius: '8px',
                border: isDark ? '1px solid #2b393f' : '1px solid #e3eaed',
                fontSize: '12.5px',
                color: isDark ? '#9cb1b8' : '#5f6f75'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <strong style={{ color: isDark ? '#ffffff' : '#17262b' }}>Acesso demonstração:</strong>
                <span
                  onClick={handlePreencherDemo}
                  style={{ color: '#5cb8a8', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Preencher
                </span>
              </div>
              <div>E-mail: <strong>dra.sofia@psicomanager.com.br</strong></div>
              <div>Senha: <strong>123456</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

import logoITSSNP from "../assets/logo-itssnp2.png"
import logoTECNM  from "../assets/logo-tecnm2.png"
import iconUser   from "../assets/icon-user.png"
import iconLock   from "../assets/icon-lock.png"
import iconEye    from "../assets/icon-eye.png"
import iconEyeOff from "../assets/icon-eye-off.png"

export default function Login() {
  const navigate  = useNavigate()
  const { login } = useAuth()

  const [usuario,        setUsuario]        = useState("")
  const [password,       setPassword]       = useState("")
  const [error,          setError]          = useState("")
  const [cargando,       setCargando]       = useState(false)
  const [verPassword,    setVerPassword]    = useState(false)

  // Fallbacks individuales si algún asset no carga
  const [logoITSSNPFail, setLogoITSSNPFail] = useState(false)
  const [logoTECNMFail,  setLogoTECNMFail]  = useState(false)
  const [iconUserFail,   setIconUserFail]   = useState(false)
  const [iconLockFail,   setIconLockFail]   = useState(false)
  const [iconEyeFail,    setIconEyeFail]    = useState(false)
  const [iconEyeOffFail, setIconEyeOffFail] = useState(false)

  /* ─── submit ──────────────────────────────────────── */
 const handleSubmit = async (e) => {
  e.preventDefault()

  const usuarioTrim = usuario.trim()

  if (!usuarioTrim || !password) {
    setError("Por favor completa todos los campos.")
    return
  }

  setError("")
  setCargando(true)

  try {

    // Detectar tipo de usuario
    const tipo = usuarioTrim === "admin" ? "admin" : "alumno"

    // Enviar login con tipo
    const res = await login(usuarioTrim, password, tipo)

    if (res.success) {

      if (tipo === "admin") {
        navigate("/dashboard", { replace: true })
      } else {
        navigate("/panel-alumno", { replace: true })
      }

    } else {
      setError(res.error || "Credenciales incorrectas.")
    }

  } catch (error) {

    console.error(error)
    setError("Error de conexión. Intenta de nuevo.")

  } finally {

    setCargando(false)

  }
}

  const fillDemo = (tipo) => {
    if (tipo === "admin") { setUsuario("admin");    setPassword("admin") }
    else                  { setUsuario("12345678"); setPassword("1234")  }
    setError("")
  }

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap" rel="stylesheet" />

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; }

        @keyframes _spin   { to { transform: rotate(360deg); } }
        @keyframes _fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes _shake  { 10%,90%{transform:translateX(-2px)} 30%,70%{transform:translateX(-4px)} 40%,60%{transform:translateX(4px)} }
        @keyframes _pulse  { 0%,100%{opacity:.6} 50%{opacity:1} }

        /* ══ Layout ══ */
        .lp-root {
          font-family: 'DM Sans', sans-serif;
          min-height: 100dvh;
          display: grid;
          grid-template-columns: 55% 45%;
          background: #0b1f4a;
        }

        /* ══ Panel izquierdo — branding ══ */
        .lp-left {
          position: relative;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 64px 56px;
          background: linear-gradient(145deg, #0b1f4a 0%, #10307a 40%, #0e6eb8 100%);
          overflow: hidden;
        }
        .lp-left::before {
          content: ''; position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,.10) 1.5px, transparent 1.5px);
          background-size: 30px 30px; pointer-events: none;
        }
        .lp-left::after {
          content: ''; position: absolute;
          width: 600px; height: 600px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,.07);
          right: -200px; top: -150px; pointer-events: none;
        }
        .lp-circle2 {
          position: absolute; width: 380px; height: 380px;
          border-radius: 50%; border: 1px solid rgba(255,255,255,.05);
          left: -120px; bottom: -100px; pointer-events: none;
        }

        /* Logos */
        .lp-logos {
          display: flex; align-items: center; gap: 20px;
          margin-bottom: 52px; position: relative; z-index: 1;
        }
        .lp-logo-box {
          background: #fff; border-radius: 14px;
          width: 120px; height: 80px;
          display: flex; align-items: center; justify-content: center;
          padding: 10px 14px;
          box-shadow: 0 8px 28px rgba(0,0,0,.30);
          transition: transform .2s; flex-shrink: 0;
        }
        .lp-logo-box:hover { transform: translateY(-3px); }
        .lp-logo-box img {
          width: 100%; height: 100%;
          object-fit: contain; object-position: center; display: block;
        }
        .lp-logo-sep { width: 1px; height: 52px; background: rgba(255,255,255,.20); flex-shrink: 0; }

        /* Ícono central */
        .lp-icon-ring {
          width: 100px; height: 100px; border-radius: 50%;
          background: rgba(255,255,255,.08); border: 1.5px solid rgba(255,255,255,.18);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 32px; position: relative; z-index: 1;
          box-shadow: 0 0 48px rgba(14,110,184,.4);
        }

        /* Copy */
        .lp-left-copy { text-align: center; position: relative; z-index: 1; max-width: 380px; }
        .lp-left-title {
          font-size: clamp(22px, 2.4vw, 32px); font-weight: 800; color: #fff;
          line-height: 1.2; letter-spacing: -.02em; margin-bottom: 10px;
        }
        .lp-left-sub {
          font-size: clamp(13px, 1.2vw, 16px); color: rgba(255,255,255,.60);
          line-height: 1.65; margin-bottom: 32px;
        }
        .lp-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .lp-chip {
          display: flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.16);
          border-radius: 20px; padding: 6px 14px;
          font-size: 12px; font-weight: 500; color: rgba(255,255,255,.82);
        }
        .lp-chip-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; flex-shrink: 0; }

        /* ══ Panel derecho — formulario ══ */
        .lp-right {
          background: #f5f7ff;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 56px clamp(28px,5vw,72px); overflow-y: auto;
        }
        .lp-card { width: 100%; max-width: 400px; animation: _fadeUp .45s cubic-bezier(.16,1,.3,1) both; }

        /* Badge */
        .lp-badge {
          display: inline-flex; align-items: center; gap: 7px;
          background: #e6edff; border: 1px solid #c7d2fe; border-radius: 20px;
          padding: 5px 13px; font-size: 11px; font-weight: 700; color: #3730a3;
          letter-spacing: .05em; text-transform: uppercase; margin-bottom: 18px;
        }
        .lp-badge-dot {
          width: 7px; height: 7px; background: #6366f1; border-radius: 50%;
          animation: _pulse 2s ease-in-out infinite;
        }
        .lp-title {
          font-size: clamp(24px, 2.8vw, 34px); font-weight: 800; color: #0f172a;
          letter-spacing: -.03em; line-height: 1.15; margin-bottom: 6px;
        }
        .lp-desc { font-size: 14px; color: #64748b; line-height: 1.6; margin-bottom: 32px; }

        /* Campos */
        .lp-field { margin-bottom: 18px; }
        .lp-label {
          display: block; font-size: 11.5px; font-weight: 700; color: #334155;
          letter-spacing: .05em; text-transform: uppercase; margin-bottom: 7px;
        }
        .lp-input-wrap { position: relative; }

        /* Icono de asset — contenedor posicionado */
        .lp-icon-left {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          width: 18px; height: 18px;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none;
        }
        .lp-icon-left img {
          width: 100%; height: 100%; object-fit: contain;
          /* Vuelve visible cualquier ícono oscuro/negro sobre fondo blanco */
          opacity: 0.5;
        }

        .lp-input {
          width: 100%; height: 50px; padding: 0 16px 0 46px;
          background: #fff; border: 1.5px solid #e2e8f0; border-radius: 12px;
          font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 400;
          color: #0f172a; outline: none;
          transition: border-color .18s, box-shadow .18s;
          -webkit-appearance: none;
        }
        .lp-input::placeholder { color: #b0bec5; }
        .lp-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3.5px rgba(59,130,246,.15); }
        .lp-input.with-btn { padding-right: 48px; }

        /* Botón ojo — usa asset */
        .lp-eye-btn {
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; padding: 0;
          width: 20px; height: 20px;
          display: flex; align-items: center; justify-content: center;
          opacity: .5; transition: opacity .15s;
        }
        .lp-eye-btn:hover { opacity: .85; }
        .lp-eye-btn img { width: 100%; height: 100%; object-fit: contain; }

        /* Hint */
        .lp-hint { display: flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 12px; color: #94a3b8; }
        .lp-hint-dot { width: 4px; height: 4px; border-radius: 50%; background: #94a3b8; flex-shrink: 0; }

        /* Error */
        .lp-error {
          display: flex; align-items: flex-start; gap: 10px;
          background: #fef2f2; border: 1px solid #fecaca; border-left: 3px solid #ef4444;
          border-radius: 10px; padding: 12px 14px; margin-bottom: 18px;
          animation: _shake .4s cubic-bezier(.36,.07,.19,.97);
        }
        .lp-error-icon { font-size: 15px; flex-shrink: 0; margin-top: 1px; }
        .lp-error-txt  { font-size: 13px; color: #b91c1c; line-height: 1.5; }

        /* Botón submit */
        .lp-btn {
          width: 100%; height: 52px;
          background: linear-gradient(135deg, #1e40af, #2563eb 55%, #0891b2);
          border: none; border-radius: 12px; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 15.5px; font-weight: 700; color: #fff;
          display: flex; align-items: center; justify-content: center; gap: 9px;
          transition: transform .18s, box-shadow .18s, opacity .18s;
          box-shadow: 0 4px 18px rgba(37,99,235,.38);
          position: relative; overflow: hidden;
        }
        .lp-btn::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(rgba(255,255,255,.10), transparent); pointer-events: none;
        }
        .lp-btn:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(37,99,235,.46); }
        .lp-btn:not(:disabled):active { transform: scale(.99); }
        .lp-btn:disabled { opacity: .65; cursor: not-allowed; }
        .lp-spinner {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,.30); border-top-color: #fff;
          border-radius: 50%; animation: _spin .7s linear infinite; flex-shrink: 0;
        }

        /* Demo */
        .lp-demo { margin-top: 22px; padding: 14px 16px; background: #fffbeb; border: 1px dashed #fcd34d; border-radius: 10px; }
        .lp-demo-title { font-size: 11px; font-weight: 700; color: #92400e; text-transform: uppercase; letter-spacing: .05em; margin-bottom: 8px; }
        .lp-demo-row   { display: flex; gap: 8px; }
        .lp-demo-btn {
          flex: 1; padding: 7px 0; background: #fef3c7; border: 1px solid #fcd34d; border-radius: 8px;
          cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 600; color: #92400e;
          transition: background .15s;
        }
        .lp-demo-btn:hover    { background: #fde68a; }
        .lp-demo-btn:disabled { opacity: .5; cursor: not-allowed; }

        /* Footer */
        .lp-footer { margin-top: 28px; text-align: center; font-size: 12px; color: #94a3b8; line-height: 1.7; }
        .lp-footer strong { color: #3b82f6; font-weight: 600; }
        .lp-copy { margin-top: 24px; font-size: 11px; color: #cbd5e1; text-align: center; }

        /* ══ Responsive ══ */
        @media (max-width: 900px) {
          .lp-root { grid-template-columns: 1fr; background: linear-gradient(145deg, #0b1f4a 0%, #10307a 40%, #0e6eb8 100%); }
          .lp-left { display: none; }
          .lp-right { background: transparent; padding: 32px 20px 40px; justify-content: flex-start; min-height: 100dvh; }
          .lp-card { background: #fff; border-radius: 20px; padding: 32px 24px 28px; box-shadow: 0 24px 60px rgba(0,0,0,.28); margin-top: 12px; }
          .lp-mobile-logos { display: flex !important; align-items: center; justify-content: center; gap: 14px; margin-bottom: 20px; }
          .lp-mobile-logo { background: #f1f5ff; border-radius: 10px; width: 80px; height: 52px; display: flex; align-items: center; justify-content: center; padding: 6px 10px; }
          .lp-mobile-logo img { width: 100%; height: 100%; object-fit: contain; object-position: center; }
          .lp-mobile-sep { width: 1px; height: 32px; background: #e2e8f0; flex-shrink: 0; }
        }
        .lp-mobile-logos { display: none; }

        @media (max-width: 480px) {
          .lp-right { padding: 20px 14px 32px; }
          .lp-card  { padding: 28px 18px 24px; }
          .lp-title { font-size: 22px; }
        }
      `}</style>

      <div className="lp-root">

        {/* ══ Panel izquierdo ══ */}
        <aside className="lp-left">
          <div className="lp-circle2" />

          <div className="lp-logos">
            <div className="lp-logo-box">
              {!logoITSSNPFail
                ? <img src={logoITSSNP} alt="ITSSNP" onError={() => setLogoITSSNPFail(true)} />
                : <span style={{fontSize:32}}>🏫</span>}
            </div>
            <div className="lp-logo-sep" />
            <div className="lp-logo-box">
              {!logoTECNMFail
                ? <img src={logoTECNM} alt="TecNM" onError={() => setLogoTECNMFail(true)} />
                : <span style={{fontSize:32}}>🎓</span>}
            </div>
          </div>

          <div className="lp-icon-ring">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <rect x="7" y="13" width="38" height="28" rx="4" stroke="white" strokeWidth="2.2" strokeOpacity=".88"/>
              <path d="M7 21h38" stroke="white" strokeWidth="2.2" strokeOpacity=".5"/>
              <circle cx="17" cy="32" r="4" fill="rgba(255,255,255,.15)" stroke="white" strokeWidth="2"/>
              <path d="M25 30h13M25 34h9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity=".7"/>
              <circle cx="43" cy="11" r="7" fill="#22c55e"/>
              <path d="M40 11l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className="lp-left-copy">
            <h1 className="lp-left-title">Sistema de<br/>Evaluación Docente</h1>
            <p className="lp-left-sub">Instituto Tecnológico Superior<br/>de la Sierra Norte de Puebla</p>
            <div className="lp-chips">
              <span className="lp-chip"><span className="lp-chip-dot"/>Evaluación anónima</span>
              <span className="lp-chip"><span className="lp-chip-dot"/>Acceso seguro SICOT</span>
              <span className="lp-chip"><span className="lp-chip-dot"/>Resultados en tiempo real</span>
            </div>
          </div>
        </aside>

        {/* ══ Panel derecho ══ */}
        <main className="lp-right">
          <div className="lp-card">

            {/* Logos compactos — solo en móvil */}
            <div className="lp-mobile-logos">
              <div className="lp-mobile-logo">
                {!logoITSSNPFail
                  ? <img src={logoITSSNP} alt="ITSSNP" onError={() => setLogoITSSNPFail(true)} />
                  : <span>🏫</span>}
              </div>
              <div className="lp-mobile-sep" />
              <div className="lp-mobile-logo">
                {!logoTECNMFail
                  ? <img src={logoTECNM} alt="TecNM" onError={() => setLogoTECNMFail(true)} />
                  : <span>🎓</span>}
              </div>
            </div>

            <div className="lp-badge"><span className="lp-badge-dot" />TecNM · ITSSNP</div>
            <h2 className="lp-title">Iniciar sesión</h2>
            <p className="lp-desc">
              Ingresa tu número de control y contraseña SICOT.
              El sistema identificará tu perfil automáticamente.
            </p>

            <form onSubmit={handleSubmit} noValidate>

              {/* Número de control */}
              <div className="lp-field">
                <label className="lp-label" htmlFor="lp-usuario">Número de control</label>
                <div className="lp-input-wrap">
                  <span className="lp-icon-left">
                    {!iconUserFail
                      ? <img src={iconUser} alt="" onError={() => setIconUserFail(true)} />
                      : <span style={{fontSize:16, opacity:.5}}>👤</span>}
                  </span>
                  <input
                    id="lp-usuario" className="lp-input" type="text"
                    placeholder="Ej: 21230001" value={usuario}
                    onChange={e => { setUsuario(e.target.value); setError("") }}
                    autoComplete="username" disabled={cargando} required
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="lp-field">
                <label className="lp-label" htmlFor="lp-password">Contraseña</label>
                <div className="lp-input-wrap">
                  <span className="lp-icon-left">
                    {!iconLockFail
                      ? <img src={iconLock} alt="" onError={() => setIconLockFail(true)} />
                      : <span style={{fontSize:16, opacity:.5}}>🔒</span>}
                  </span>
                  <input
                    id="lp-password" className="lp-input with-btn"
                    type={verPassword ? "text" : "password"}
                    placeholder="••••••••" value={password}
                    onChange={e => { setPassword(e.target.value); setError("") }}
                    autoComplete="current-password" disabled={cargando} required
                  />
                  <button
                    type="button" className="lp-eye-btn"
                    onClick={() => setVerPassword(v => !v)}
                    tabIndex={-1}
                    aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    {verPassword
                      ? (!iconEyeOffFail
                          ? <img src={iconEyeOff} alt="ocultar" onError={() => setIconEyeOffFail(true)} />
                          : <span style={{fontSize:16}}>🙈</span>)
                      : (!iconEyeFail
                          ? <img src={iconEye} alt="mostrar" onError={() => setIconEyeFail(true)} />
                          : <span style={{fontSize:16}}>👁️</span>)
                    }
                  </button>
                </div>
                <p className="lp-hint">
                  <span className="lp-hint-dot" />
                  Usa la misma contraseña que en el portal SICOT
                </p>
              </div>

              {error && (
                <div className="lp-error" role="alert">
                  <span className="lp-error-icon">⚠️</span>
                  <p className="lp-error-txt">{error}</p>
                </div>
              )}

              <button type="submit" className="lp-btn" disabled={cargando}>
                {cargando
                  ? <><div className="lp-spinner" /> Verificando…</>
                  : <>Ingresar al sistema →</>
                }
              </button>
            </form>

            {/* Demo — eliminar en producción */}
            <div className="lp-demo">
              <p className="lp-demo-title">🧪 Credenciales de prueba</p>
              <div className="lp-demo-row">
                <button type="button" className="lp-demo-btn" onClick={() => fillDemo("alumno")} disabled={cargando}>
                  👤 Alumno (12345678 / 1234)
                </button>
                <button type="button" className="lp-demo-btn" onClick={() => fillDemo("admin")} disabled={cargando}>
                  🔐 Admin (admin / admin)
                </button>
              </div>
            </div>

            <p className="lp-footer">
              ¿Olvidaste tu contraseña?<br/>
              Comunícate con el <strong>departamento de sistemas</strong>.
            </p>
            <p className="lp-copy">© 2026 · ITSSNP · Sistema de Evaluación Docente · SWATCorps</p>
          </div>
        </main>
      </div>
    </>
  )
}
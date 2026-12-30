import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

const MAX_ATTEMPTS = 5;
const COOLDOWN_SECONDS = 30;
const GENERIC_AUTH_ERROR =
  'Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.';

export const AdminLogin = ({ onBackToStore, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading || cooldown > 0) return;

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMsg('Completa tu correo electrónico y contraseña.');
      return;
    }

    // Acceso privado por defecto mientras se conecta Supabase Auth
    if (typeof onLogin !== 'function') {
      setErrorMsg(
        'Acceso bloqueado: conecta Supabase Auth antes de habilitar el inicio de sesión.'
      );
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const result = await onLogin(cleanEmail, password);
      if (result?.error) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);

        if (nextAttempts >= MAX_ATTEMPTS) {
          setCooldown(COOLDOWN_SECONDS);
          setFailedAttempts(0);
          setErrorMsg(
            `Demasiados intentos. Espera ${COOLDOWN_SECONDS} segundos antes de volver a intentarlo.`
          );
        } else {
          // Nunca revelar si el correo está registrado
          setErrorMsg(GENERIC_AUTH_ERROR);
        }
      } else {
        setFailedAttempts(0);
      }
    } catch {
      setErrorMsg(GENERIC_AUTH_ERROR);
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled = isLoading || cooldown > 0;

  return (
    <div className="min-h-screen bg-crema text-tinta font-sans flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-3xl border border-tinta/10 shadow-xl p-6 sm:p-9"
      >
        {/* Encabezado de la tarjeta (sin header global) */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-primario border-2 border-lima shadow-md flex items-center justify-center mb-4">
            <Lock className="w-7 h-7 text-white" />
          </div>

          <span
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl text-primario tracking-wide mb-1"
          >
            Micheladas DyC
          </span>

          <p className="text-xs font-bold uppercase tracking-widest text-tinta/60 mb-3">
            Acceso Restringido
          </p>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-tinta tracking-tight">
            Panel de Administración
          </h1>

          <p className="text-sm text-tinta/70 mt-2 max-w-xs">
            Solo personal autorizado. Inicia sesión para gestionar el menú,
            precios y disponibilidad.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold text-tinta mb-1.5"
            >
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-tinta/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isDisabled}
                placeholder="admin@micheladasdyc.com"
                className="w-full bg-crema border border-tinta/20 text-tinta placeholder:text-tinta/40 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primario focus:ring-2 focus:ring-lima/50 transition-all disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-tinta"
              >
                Contraseña
              </label>
              <button
                type="button"
                onClick={() => setShowRecovery((prev) => !prev)}
                className="text-xs font-semibold text-primario hover:underline cursor-pointer"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-tinta/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isDisabled}
                placeholder="••••••••"
                className="w-full bg-crema border border-tinta/20 text-tinta placeholder:text-tinta/40 rounded-xl pl-10 pr-11 py-2.5 text-sm focus:outline-none focus:border-primario focus:ring-2 focus:ring-lima/50 transition-all disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-tinta/55 hover:text-primario p-1 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Aviso de recuperación */}
          <AnimatePresence>
            {showRecovery && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-crema border border-mango/60 rounded-xl p-3 text-xs text-tinta/80 leading-relaxed"
              >
                La recuperación se realiza únicamente mediante correo verificado
                o con el administrador del sistema. Si tu cuenta está autorizada,
                solicita un enlace de restablecimiento.
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error genérico */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={!isDisabled ? { scale: 1.01 } : undefined}
            whileTap={!isDisabled ? { scale: 0.97 } : undefined}
            type="submit"
            disabled={isDisabled}
            className="w-full bg-primario hover:bg-tinta text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-lima" />
                Verificando...
              </>
            ) : cooldown > 0 ? (
              `Intenta de nuevo en ${cooldown}s`
            ) : (
              <>
                <LogIn className="w-5 h-5 text-lima" />
                Iniciar Sesión
              </>
            )}
          </motion.button>
        </form>

        {/* Pie de tarjeta */}
        <div className="mt-7 pt-5 border-t border-tinta/10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-tinta/70 hover:text-primario transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al catálogo público
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs text-tinta/50">
            <ShieldCheck className="w-3.5 h-3.5 text-primario" />
            <span>Sesión protegida y verificación de rol</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

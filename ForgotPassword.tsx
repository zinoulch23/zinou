import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { InputField, PrimaryButton } from '@/components/shared';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-[400px]">
        <Link to="/login" className="inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to login
        </Link>

        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center">
              <span className="text-on-surface font-bold">D</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-on-surface mb-2">Reset Password</h1>
          <p className="text-on-surface-variant text-sm">Enter your email and we'll send you a reset link</p>
        </div>

        <div className="bg-surface rounded-2xl p-6 lg:p-8 shadow-card">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
              <CheckCircle size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-on-surface font-semibold mb-2">Check your email</h3>
              <p className="text-on-surface-variant text-sm mb-4">We've sent a password reset link to {email}</p>
              <Link to="/login" className="text-primary text-sm hover:underline">Back to login</Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <InputField label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setEmail(e.target.value)} />
                <Mail size={16} className="absolute right-4 top-[38px] text-on-surface-variant/50" />
              </div>
              <PrimaryButton type="submit" fullWidth disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </PrimaryButton>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { formatRuPhone, isValidRuPhone } from '../utils/phone';
import { EASE_PREMIUM } from './MotionPrimitives';

interface CallbackFormProps {
  initialSubject?: string;
  compact?: boolean;
  formId?: string;
}

export function CallbackForm({
  initialSubject = '',
  compact = false,
  formId = 'callback',
}: CallbackFormProps) {
  const [nameOrCompany, setNameOrCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [direction, setDirection] = useState('');
  const [comment, setComment] = useState(initialSubject ? `Задача: ${initialSubject}` : '');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  useEffect(() => {
    if (initialSubject) {
      setComment(`Задача: ${initialSubject}`);
    }
  }, [initialSubject]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (nameOrCompany.trim().length < 2) {
      setError('Пожалуйста, укажите ваше имя или название организации.');
      return;
    }
    if (!isValidRuPhone(phone)) {
      setError('Введите корректный российский номер телефона в формате +7 (XXX) XXX-XX-XX.');
      return;
    }
    if (!consent) {
      setError('Необходимо подтвердить согласие на обработку персональных данных (152-ФЗ).');
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('submitted');
    }, 300);
  };

  const resetForm = () => {
    setNameOrCompany('');
    setPhone('');
    setDirection('');
    setComment(initialSubject ? `Задача: ${initialSubject}` : '');
    setConsent(false);
    setError(null);
    setStatus('idle');
  };

  if (status === 'submitted') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        className="rounded-2xl border border-white/14 bg-[#1B252B] p-6 sm:p-7"
      >
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#6CECEC]">
          <span className="h-2 w-2 rounded-full bg-[#2AA3A3]" aria-hidden="true" />
          <span>Заявка принята</span>
        </div>
        <h3 className="mt-3 text-xl font-medium text-white">
          Спасибо, ваш запрос передан в инженерный отдел
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#D8E5EA]">
          Контакт: <span className="font-medium text-white">{nameOrCompany.trim()}</span>,{' '}
          <span className="font-medium text-[#6CECEC]">{phone}</span>
          {direction ? ` · ${direction}` : ''}. Специалист {COMPANY.fullName} свяжется с вами для обсуждения объекта, объёмов и сроков работ.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <a href={COMPANY.phoneHref} className="text-sm font-medium text-[#6CECEC] hover:underline">
            {COMPANY.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-full border border-white/20 px-5 py-2 text-xs font-medium text-white transition-colors duration-300 hover:border-white/50"
          >
            Отправить ещё заявку
          </button>
        </div>
      </motion.div>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-white/14 bg-[#182227] px-4 py-3 text-sm text-white placeholder:text-[#7A929E] outline-none transition-colors duration-300 focus:border-[#2AA3A3]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor={`${formId}-name`} className="mb-1.5 block text-xs font-medium text-[#D8E5EA]">
            Имя или организация *
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            value={nameOrCompany}
            onChange={(e) => setNameOrCompany(e.target.value)}
            placeholder="Алексей, ООО «УралСтрой»"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="mb-1.5 block text-xs font-medium text-[#D8E5EA]">
            Телефон *
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onFocus={() => {
              if (!phone) setPhone('+7 ');
            }}
            onChange={(e) => setPhone(formatRuPhone(e.target.value))}
            placeholder="+7 (982) 014-19-19"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-direction`} className="mb-1.5 block text-xs font-medium text-[#D8E5EA]">
          Направление работ
        </label>
        <div className="relative">
          <select
            id={`${formId}-direction`}
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
            className={`${inputClass} akrotek-select cursor-pointer`}
          >
            <option value="" className="bg-[#1F2B31] text-[#98AEB9]">
              Выберите направление (необязательно)
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.title} className="bg-[#1F2B31] text-white">
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-comment`} className="mb-1.5 block text-xs font-medium text-[#D8E5EA]">
          Объект и краткое описание задачи
        </label>
        <textarea
          id={`${formId}-comment`}
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Город, тип объекта, ориентировочный объём или сроки"
          className={inputClass}
        />
      </div>

      <label
        htmlFor={`${formId}-consent`}
        className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-[#98AEB9]"
      >
        <input
          id={`${formId}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border border-white/30 bg-[#182227] accent-[#2AA3A3]"
        />
        <span>
          Даю согласие на обработку персональных данных в соответствии с{' '}
          <a
            href={COMPANY.documents.privacyPolicy}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D8E5EA] underline decoration-white/25 transition-colors duration-300 hover:text-[#6CECEC]"
          >
            Политикой обработки ПДн
          </a>
          ,{' '}
          <a
            href={COMPANY.documents.privacyConsent}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D8E5EA] underline decoration-white/25 transition-colors duration-300 hover:text-[#6CECEC]"
          >
            Согласием на обработку ПДн
          </a>{' '}
          и{' '}
          <Link to="/privacy" className="text-[#D8E5EA] underline decoration-white/25 transition-colors duration-300 hover:text-[#6CECEC]">
            152-ФЗ
          </Link>
          .
        </span>
      </label>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          role="alert"
          className="rounded-xl border border-[#FF7A7A]/45 bg-[#FF7A7A]/10 px-4 py-3 text-xs text-[#FFD1D1]"
        >
          {error}
        </motion.div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#6CECEC] px-7 py-3.5 text-sm font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white disabled:opacity-60 sm:w-auto sm:min-w-[230px]"
        >
          <span>{status === 'submitting' ? 'Отправка заявки...' : 'Отправить заявку'}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}

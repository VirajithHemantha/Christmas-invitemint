import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RsvpFormData } from '../types';
import { invite } from '../invite';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const field =
  'font-serif w-full border-0 border-b border-champagne/30 bg-transparent px-0 py-2.5 text-xl text-ivory placeholder-ivory/25 outline-none transition focus:border-champagne';
const label = 'eyebrow block !text-[9px] text-champagne/70';

export default function RsvpModal({ isOpen, onClose }: RsvpModalProps) {
  const [formData, setFormData] = useState<RsvpFormData>({
    fullName: '',
    department: '',
    phone: '',
    attending: 'yes',
    dietary: 'standard',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');
    try {
      // text/plain avoids a CORS preflight, which Apps Script does not support
      const res = await fetch(invite.rsvpScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          branch: formData.department.trim(),
          phone: formData.phone.trim(),
          attending: formData.attending,
          dietary: formData.dietary,
        }),
      });
      const result = await res.json();
      if (!result.ok) throw new Error(result.error || 'Submission failed');
    } catch (err) {
      console.error('RSVP submission failed', err);
      setSubmitError('Could not save your RSVP. Please check your connection and try again.');
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(false);
    setIsSubmitted(true);

    if (formData.attending === 'yes') {
      try {
        const colors = ['#fff3d0', '#dcbc7c', '#b98b45', '#ffffff'];
        confetti({ particleCount: 70, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors, shapes: ['star', 'circle'], zIndex: 200 });
        confetti({ particleCount: 70, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors, shapes: ['star', 'circle'], zIndex: 200 });
      } catch {
        /* decorative */
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="RSVP"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 220, damping: 30 }}
            className="relative max-h-[92svh] w-full max-w-md overflow-y-auto rounded-t-[28px] border-t border-champagne/30 bg-[#2c050a]/95 px-7 pb-[max(2rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-30px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:rounded-[28px] sm:border"
          >
            <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-ivory/20" />
            <button
              onClick={onClose}
              type="button"
              aria-label="Close"
              className="absolute right-5 top-5 h-8 w-8 rounded-full text-xl leading-none text-ivory/50 transition hover:text-ivory"
            >
              ×
            </button>

            {!isSubmitted ? (
              <>
                <div className="text-center">
                  <p className="eyebrow text-champagne/70">{invite.eventName}</p>
                  <p className="font-script mt-1 text-5xl text-ivory">Kindly reply</p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <label className="block">
                    <span className={label}>Your name</span>
                    <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className={field} />
                  </label>
                  <label className="block">
                    <span className={label}>Branch</span>
                    <input type="text" required value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className={field} />
                  </label>
                  <label className="block">
                    <span className={label}>Mobile</span>
                    <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={field} />
                  </label>

                  <div className="relative grid grid-cols-2 rounded-full border border-champagne/30 p-1">
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#f6e2b0] to-[#c99a52]"
                      style={{ left: formData.attending === 'yes' ? 4 : 'calc(50%)' }}
                    />
                    {(
                      [
                        ['yes', 'Joyfully yes'],
                        ['no', 'Sadly no'],
                      ] as const
                    ).map(([v, text]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setFormData({ ...formData, attending: v })}
                        className={`font-serif relative z-10 rounded-full py-2.5 text-lg italic transition-colors ${
                          formData.attending === v ? 'text-[#1a120a]' : 'text-ivory/60'
                        }`}
                      >
                        {text}
                      </button>
                    ))}
                  </div>

                  {formData.attending === 'yes' && (
                    <div>
                      <span className={label}>Dinner</span>
                      <div className="mt-3 flex gap-2">
                        {(['standard', 'vegetarian', 'halal'] as const).map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setFormData({ ...formData, dietary: d })}
                            className={`eyebrow flex-1 rounded-full border py-2.5 !text-[9px] !tracking-[0.2em] transition ${
                              formData.dietary === d ? 'border-champagne bg-champagne/15 text-ivory' : 'border-ivory/10 text-ivory/50'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {submitError && <p className="text-center text-sm text-red-300">{submitError}</p>}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-solid eyebrow w-full rounded-full py-4 !text-[11px] !font-semibold disabled:cursor-wait disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending…' : 'Send reply'}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-10 text-center">
                <p className="eyebrow text-champagne/70">Thank you</p>
                <p className="font-script mt-2 text-6xl text-ivory">{formData.fullName.trim().split(' ')[0]}</p>
                <p className="font-serif mx-auto mt-5 max-w-xs text-xl italic leading-relaxed text-ivory/75">
                  {formData.attending === 'yes'
                    ? 'Your place by the tree is saved. See you there!'
                    : 'We’ll miss you. Wishing you a very merry Christmas.'}
                </p>
                <button onClick={onClose} className="btn-line eyebrow mt-10 rounded-full px-10 py-3.5">
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

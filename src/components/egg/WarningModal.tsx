"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WarningModalProps {
  open: boolean;
  eggName: string;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

export function WarningModal({ open, eggName, onClose, onConfirm, isLoading }: WarningModalProps) {
  const [checked, setChecked] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-surface border border-border rounded-xl p-6 max-w-md w-full shadow-xl"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-danger/20 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-text-primary font-semibold text-sm">Ganti Egg ke {eggName}</h3>
                <p className="text-text-muted text-xs mt-1 leading-relaxed">
                  Mengganti egg akan <span className="text-danger font-medium">MENGINSTAL ULANG</span> server
                  dan dapat menghapus semua file. Pastikan kamu sudah membackup data penting sebelum melanjutkan.
                </p>
              </div>
            </div>

            <label className="flex items-start gap-3 p-3 rounded-lg bg-surface-alt cursor-pointer mb-4">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm text-text-muted">
                Saya sudah membackup data server dan mengerti bahwa semua file mungkin akan terhapus
              </span>
            </label>

            <div className="flex gap-3 justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm text-text-muted hover:text-text-primary transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => { onConfirm(); setChecked(false); }}
                disabled={!checked || isLoading}
                className="px-4 py-2 rounded-lg bg-danger hover:bg-danger-hover disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Mengganti...
                  </span>
                ) : (
                  "Ganti Egg"
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React, { useMemo } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { EMPRESA } from '../config/empresa';
import { crearDetectorToques, crearUrlWhatsApp } from '../utils/formato';

export default function Footer({ onTriggerAdminTotal }) {
  const manejarToquesAdmin = useMemo(
    () => crearDetectorToques(5, 2000, onTriggerAdminTotal),
    [onTriggerAdminTotal]
  );

  const urlSoporte = crearUrlWhatsApp(
    EMPRESA.desarrollador.whatsappSoporte,
    `Hola ${EMPRESA.desarrollador.texto}, consulta desde ${EMPRESA.nombre}.`
  );

  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-[#FAFAFA] py-6 text-xs text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6">
        {/* Bloque izquierdo: Marca, dirección física y botón píldora rojo de Google Maps */}
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <p>
            <span className="font-semibold text-slate-800">{EMPRESA.nombre}</span> —{' '}
            {EMPRESA.eslogan}
          </p>

          {EMPRESA.ubicacion?.direccion && (
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="text-[11px] text-slate-500">
                {EMPRESA.ubicacion.direccion}
              </span>

              {EMPRESA.ubicacion.googleMapsUrl && (
                <a
                  href={EMPRESA.ubicacion.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir ubicación de Cristalia en Google Maps"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-medium text-white shadow-2xs transition hover:bg-red-700 active:scale-[0.98]"
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>Ubícanos en Google Maps</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Bloque derecho: Firma del desarrollador (5 toques admin) + WhatsApp soporte */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={manejarToquesAdmin}
            className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 transition hover:text-slate-700 cursor-pointer select-none"
          >
            <img
              src={EMPRESA.desarrollador.logoUrl}
              alt={EMPRESA.desarrollador.texto}
              className="h-4 w-4 object-contain"
            />
            <span>{EMPRESA.desarrollador.texto}</span>
          </button>

          <a
            href={urlSoporte}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp soporte técnico"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
          >
            <MessageCircle className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
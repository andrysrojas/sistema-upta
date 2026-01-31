"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function WelcomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-base-100 p-6">
      
      {/* ESPACIADOR SUPERIOR PARA CENTRAR EL CONTENIDO */}
      <div className="flex-grow flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 max-w-2xl"
        >
          {/* Logo Centrado y Animado */}
          <div className="flex justify-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative w-48 h-48 drop-shadow-2xl"
            >
              <Image 
                src="/logo-upta.png" 
                alt="Logo UPT Aragua"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-black text-primary uppercase tracking-tight">
              Sistema de Control de Estudios
            </h1>
            <p className="text-xl opacity-70 italic font-light">
              Cursos de Extensión Universitaria
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center pt-4">
            {/* BOTÓN ENTRAR AL SISTEMA */}
            <Link href="/menus" className="btn btn-primary btn-lg px-12 rounded-full shadow-lg hover:shadow-primary/30 transition-all">
              Entrar al Sistema
            </Link>
            
            {/* BOTÓN PRÓXIMAMENTE COMPRA $UPTA */}
            <button className="btn btn-outline btn-warning border-2 opacity-70 cursor-not-allowed rounded-full px-8">
              🪙 Próximamente: Compra de $UPTA
            </button>
            
            <div className="badge badge-outline badge-success gap-2 py-3 px-4 mt-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              Certificación Blockchain Activa
            </div>
          </div>
        </motion.div>
      </div>

      {/* PIE DE PÁGINA (Footer solicitado) */}
      <footer className="w-full text-center py-6 mt-8 border-t border-base-300 space-y-1">
        <p className="text-base-content/50 text-xs font-medium tracking-widest uppercase">
          Realizado por: <span className="text-primary font-bold">Andrys Rojas</span>
        </p>
        <p className="text-base-content/40 text-[10px] font-bold uppercase tracking-[0.2em]">
          UPT Aragua — <span className="italic">Sede La Victoria</span>
        </p>
      </footer>
      
    </div>
  );
}
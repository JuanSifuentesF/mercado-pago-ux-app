import React, { useState } from 'react';
import { CreditCard, ChevronLeft, ShieldCheck, Lock, ExternalLink, Box, LayoutTemplate, Code } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('pro');
  const [proModalOpen, setProModalOpen] = useState(false);

  // Información del producto simulado
  const product = {
    name: "Zapatillas Urban Flow",
    price: "S/ 350.00",
    image: "👟"
  };

  return (
    <div className="container mx-auto min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-gray-800">

      {/* Panel Izquierdo: Controles y Explicación */}
      <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-white border-r border-gray-200">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Opciones de Checkout</h1>
        <p className="text-gray-600 mb-8">
          Selecciona una opción para visualizar cómo se vería la pantalla de pago en tu aplicación móvil.
        </p>

        <div className="space-y-4">
          {/* Opción 1: Checkout Pro */}
          <button
            onClick={() => { setActiveTab('pro'); setProModalOpen(false); }}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${activeTab === 'pro' ? 'border-blue-500 bg-blue-50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
          >
            <div className={`p-3 rounded-lg ${activeTab === 'pro' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
              <ExternalLink size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">1. Checkout Pro (WebView)</h3>
              <p className="text-sm text-gray-600 mt-1">El usuario toca un botón y es llevado a una página externa o un modal que carga la web de Mercado Pago.</p>
            </div>
          </button>

          {/* Opción 2: Checkout Bricks */}
          <button
            onClick={() => { setActiveTab('bricks'); setProModalOpen(false); }}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${activeTab === 'bricks' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
          >
            <div className={`p-3 rounded-lg ${activeTab === 'bricks' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
              <LayoutTemplate size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">2. Checkout Bricks</h3>
              <p className="text-sm text-gray-600 mt-1">El formulario de pago se carga dentro de tu misma pantalla. Es un diseño moderno proveído por MP (embebido).</p>
            </div>
          </button>

          {/* Opción 3: Nativo */}
          <button
            onClick={() => { setActiveTab('native'); setProModalOpen(false); }}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${activeTab === 'native' ? 'border-slate-800 bg-slate-50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
          >
            <div className={`p-3 rounded-lg ${activeTab === 'native' ? 'bg-slate-200 text-slate-800' : 'bg-gray-100 text-gray-500'}`}>
              <Code size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">3. Nativo (Custom)</h3>
              <p className="text-sm text-gray-600 mt-1">Tú diseñas cada botón y campo de texto. La experiencia es 100% inmersiva y respeta el "Look & Feel" de tu app.</p>
            </div>
          </button>
        </div>
      </div>

      {/* Panel Derecho: Simulador de Teléfono */}
      <div className="w-full md:w-1/2 p-8 flex items-center justify-center bg-gray-100">

        {/* Dispositivo Móvil (Mockup) */}
        <div className="relative w-[320px] h-[650px] bg-black rounded-[40px] p-3 shadow-2xl border-[6px] border-gray-800">
          {/* Pantalla */}
          <div className="w-full h-full bg-gray-50 rounded-[30px] overflow-hidden relative flex flex-col">

            {/* Header de la App Simulada */}
            <div className="bg-white px-4 pt-8 pb-4 flex items-center justify-between shadow-sm z-10 relative">
              <ChevronLeft className="text-gray-800 cursor-pointer" />
              <span className="font-semibold text-gray-800">Completar Compra</span>
              <div className="w-6"></div> {/* Spacer */}
            </div>

            {/* Contenido scrolleable */}
            <div className="flex-1 overflow-y-auto pb-6 relative">

              {/* Resumen del Pedido (Común a todos) */}
              <div className="p-4 bg-white mb-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Resumen de tu pedido</h4>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-3xl">
                    {product.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-sm text-gray-500">Talla 42 • Color Negro</p>
                  </div>
                  <div className="font-bold text-gray-900">
                    {product.price}
                  </div>
                </div>
              </div>

              {/* Contenido Dinámico según la pestaña seleccionada */}
              <div className="px-4 mt-4">

                {/* --- VISTA: CHECKOUT PRO --- */}
                {activeTab === 'pro' && (
                  <div className="animate-fade-in">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Método de Pago</h4>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CreditCard className="text-blue-500" />
                        <span className="text-sm font-medium">Mercado Pago / Tarjetas</span>
                      </div>
                    </div>

                    <div className="mt-8">
                      <button
                        onClick={() => setProModalOpen(true)}
                        className="w-full bg-[#009EE3] text-white py-4 rounded-xl font-semibold text-lg flex justify-center items-center gap-2 hover:bg-[#008ACA] transition-colors"
                      >
                        Pagar {product.price}
                        <ExternalLink size={18} />
                      </button>
                      <p className="text-xs text-center text-gray-500 mt-3 flex items-center justify-center gap-1">
                        <Lock size={12} /> Serás redirigido a una web segura
                      </p>
                    </div>

                    {/* Modal Simulando el WebView de Mercado Pago */}
                    {proModalOpen && (
                      <div className="absolute inset-0 bg-white z-50 flex flex-col animate-slide-up">
                        <div className="bg-[#009EE3] p-4 pt-8 flex items-center text-white">
                          <button onClick={() => setProModalOpen(false)}>
                            <ChevronLeft />
                          </button>
                          <span className="flex-1 text-center font-semibold">Mercado Pago</span>
                          <div className="w-6"></div>
                        </div>
                        <div className="p-4 bg-gray-100 flex-1">
                          <div className="bg-white p-4 rounded-lg shadow-sm mb-4 text-center">
                            <p className="text-sm text-gray-500">Total a pagar</p>
                            <h2 className="text-2xl font-bold">{product.price}</h2>
                          </div>
                          <h3 className="font-medium text-gray-700 mb-3">¿Cómo quieres pagar?</h3>
                          <div className="space-y-2">
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><CreditCard size={16} /></div>
                              <span className="font-medium">Nueva tarjeta</span>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600"><Box size={16} /></div>
                              <span className="font-medium">Efectivo en agentes</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* --- VISTA: CHECKOUT BRICKS --- */}
                {activeTab === 'bricks' && (
                  <div className="animate-fade-in">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Pago (Embebido)</h4>

                    {/* Contenedor que simula el iframe/webview del Brick */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                      <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-500">Mercado Pago Seguro</span>
                      </div>
                      <div className="p-4 space-y-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Número de tarjeta</label>
                          <div className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 flex items-center text-gray-400">
                            0000 0000 0000 0000
                            <CreditCard size={18} className="ml-auto" />
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-1/2">
                            <label className="block text-xs text-gray-500 mb-1">Vencimiento</label>
                            <div className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 text-gray-400">MM/AA</div>
                          </div>
                          <div className="w-1/2">
                            <label className="block text-xs text-gray-500 mb-1">CVC</label>
                            <div className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 text-gray-400">123</div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Titular de la tarjeta</label>
                          <div className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 text-gray-400">Nombre completo</div>
                        </div>

                        <button className="w-full bg-[#009EE3] text-white py-3 rounded-lg font-medium mt-2">
                          Pagar {product.price}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* --- VISTA: SDK NATIVO --- */}
                {activeTab === 'native' && (
                  <div className="animate-fade-in">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tu método de pago</h4>

                    {/* UI 100% personalizada con el tema de la app */}
                    <div className="space-y-3">
                      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-lg relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-800 rounded-full opacity-50"></div>
                        <div className="relative z-10">
                          <div className="flex justify-between items-center mb-6">
                            <ShieldCheck size={24} className="text-emerald-400" />
                            <span className="text-xs font-medium tracking-widest text-slate-300">VISA</span>
                          </div>
                          <div className="font-mono text-lg tracking-widest mb-2 opacity-90">
                            •••• •••• •••• 4242
                          </div>
                          <div className="flex justify-between text-xs opacity-75">
                            <span>Juan Pérez</span>
                            <span>12/25</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-white border-2 border-slate-200 text-slate-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                        + Agregar nueva tarjeta
                      </button>

                      <div className="mt-8">
                        <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-semibold text-lg hover:bg-slate-800 transition-colors shadow-lg">
                          Confirmar Compra
                        </button>
                        <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-wider flex items-center justify-center gap-1">
                          <Lock size={10} /> Pagos procesados de forma segura
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Home Indicator simulado */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    tel: '',
    tipoObra: '',
    mensagem: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulating API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ nome: '', tel: '', tipoObra: '', mensagem: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-strongBlue rounded-[16px] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-strongBlue/10">
          <div className="lg:w-1/3 bg-[#0C6AA2] p-10 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl mb-6 font-montserrat">Fale Conosco</h2>
              <p className="text-gray-100 mb-10 leading-relaxed text-sm">
                Estamos prontos para ouvir sobre o seu projeto e oferecer a melhor solução técnica em Salvador e região.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2 rounded-brand">
                    <Phone className="text-primaryBlue w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-200 font-bold uppercase">Telefone / WhatsApp</p>
                    <p className="text-lg font-semibold">(71) 99999-9999</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2 rounded-brand">
                    <Mail className="text-primaryBlue w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-200 font-bold uppercase">E-mail</p>
                    <p className="text-lg font-semibold">contato@construbahia.eng.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2 rounded-brand">
                    <MapPin className="text-primaryBlue w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-200 font-bold uppercase">Localização</p>
                    <p className="text-sm">Salvador - Bahia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-gray-100 font-bold uppercase tracking-widest text-[10px]">CREA-BA REGISTRADO</p>
            </div>
          </div>

          <div className="lg:w-2/3 p-10 bg-white">
            <h3 className="text-2xl text-strongBlue mb-8">Solicite seu Orçamento Gratuito</h3>
            
            {status === 'success' ? (
              <div className="bg-blue-50 border border-primaryBlue/20 text-strongBlue p-8 rounded-brand text-center">
                <h4 className="text-xl font-bold mb-2">Mensagem enviada com sucesso!</h4>
                <p className="text-bodyText">Nossa equipe técnica entrará em contato em até 24h úteis.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-bodyText mb-2">Seu Nome *</label>
                    <input
                      type="text"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleChange}
                      placeholder="Ex: João Silva"
                      className="w-full px-4 py-3 rounded-brand border border-gray-200 focus:ring-2 focus:ring-primaryBlue focus:border-transparent outline-none transition-all text-bodyText"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-bodyText mb-2">WhatsApp / Telefone *</label>
                    <input
                      type="tel"
                      name="tel"
                      required
                      value={formData.tel}
                      onChange={handleChange}
                      placeholder="(71) 99999-9999"
                      className="w-full px-4 py-3 rounded-brand border border-gray-200 focus:ring-2 focus:ring-primaryBlue focus:border-transparent outline-none transition-all text-bodyText"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-bodyText mb-2">Tipo de Obra / Serviço</label>
                  <select
                    name="tipoObra"
                    value={formData.tipoObra}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-brand border border-gray-200 focus:ring-2 focus:ring-primaryBlue focus:border-transparent outline-none transition-all text-bodyText bg-white"
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="residencial">Construção Residencial</option>
                    <option value="comercial">Reforma Comercial</option>
                    <option value="predial">Manutenção Predial / Condomínio</option>
                    <option value="eletrica">Instalações (Elétrica/Hidráulica)</option>
                    <option value="impermeabilizacao">Impermeabilização</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-bodyText mb-2">Dê detalhes da sua necessidade</label>
                  <textarea
                    name="mensagem"
                    rows={4}
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Conte-nos um pouco sobre o que você precisa..."
                    className="w-full px-4 py-3 rounded-brand border border-gray-200 focus:ring-2 focus:ring-primaryBlue focus:border-transparent outline-none transition-all resize-none text-bodyText"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full md:w-auto bg-primaryBlue text-white px-10 py-4 rounded-brand font-bold text-lg hover:bg-strongBlue transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-3"
                >
                  {status === 'submitting' ? 'Enviando...' : (
                    <>
                      Solicitar Orçamento Grátis <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Mapa Interativo do Google Maps */}
        <div className="mt-12 overflow-hidden rounded-brand shadow-lg border border-gray-200 bg-iceGray">
          <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
            <h4 className="text-strongBlue text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <MapPin size={16} className="text-primaryBlue" /> Nossa Sede em Salvador
            </h4>
            <span className="text-xs text-bodyText font-semibold">Caminho das Árvores, Edf. Thomé de Souza</span>
          </div>
          <div className="relative w-full h-[400px]">
            <iframe
              title="Localização Construbahia Salvador"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.973307686561!2d-38.45524312401679!3d-12.97354145917395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7161b16c701416f%3A0x67341e3a47926b47!2sEdf.%20Thom%C3%A9%20de%20Souza!5e0!3m2!1spt-BR!2sbr!4v1714856400000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] contrast-[1.1]"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

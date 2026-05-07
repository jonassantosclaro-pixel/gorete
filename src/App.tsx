/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Stethoscope, 
  Briefcase, 
  BookOpen, 
  Settings, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook,
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Users,
  Award,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AIAssistant } from './components/AIAssistant';

const WHATSAPP_NUMBER = "5586999486289";
const LOGO_URL = "https://i.postimg.cc/85nMWD0S/644277517-918832973844228-6786845569364202470-n.jpg";
const INSTAGRAM_URL = "https://www.instagram.com/institutogoreterezendeoficial";
const FACEBOOK_URL = "https://www.facebook.com/share/1GGYwkNEfY/";
const INSTAGRAM_HANDLE = "institutogoreterezendeoficial";

const categories = [
  {
    id: 'graduation',
    title: 'Graduação',
    subtitle: 'EAD e Híbrido',
    icon: <GraduationCap className="w-8 h-8 text-brand-gold" />,
    courses: [
      { area: 'Saúde', list: 'Terapia Ocupacional, Fisioterapia, Enfermagem, Nutrição e Farmácia.' },
      { area: 'Gestão', list: 'Administração, Ciências Contábeis e Marketing.' },
      { area: 'Educação', list: 'Pedagogia e diversas licenciaturas.' },
    ],
    bg: 'bg-white border border-brand-border'
  },
  {
    id: 'postgrad',
    title: 'Pós-Graduação',
    subtitle: 'Especializações Focadas',
    icon: <Award className="w-8 h-8 text-brand-gold" />,
    courses: [
      { area: 'EAD', list: 'Educação, Gestão, Direito, Saúde e MBA em Marketing Digital.' }
    ],
    bg: 'bg-brand-navy text-white'
  },
  {
    id: 'technical',
    title: 'Cursos Técnicos',
    subtitle: 'Duração de 12 meses',
    icon: <Settings className="w-8 h-8 text-brand-gold" />,
    courses: [
      { area: 'Rápido', list: 'Secretária Escolar, Gestão Pública, Segurança do Trabalho e outros.' }
    ],
    bg: 'bg-white border border-brand-border'
  },
  {
    id: 'professional',
    title: 'Profissionalizantes',
    subtitle: 'Capacitações Rápidas',
    icon: <BookOpen className="w-8 h-8 text-brand-navy" />,
    courses: [
      { area: 'Início', list: 'Áreas administrativas e operacionais para dar o primeiro passo.' }
    ],
    bg: 'bg-brand-gold text-brand-navy'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Floating WhatsApp Bubble */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center border-4 border-white"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} fill="currentColor" />
      </motion.button>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm h-20' : 'bg-transparent h-24'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center border-b border-brand-border/0 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm overflow-hidden border border-brand-border">
              <img src={LOGO_URL} alt="Instituto Gorete Rezende" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-bold text-lg leading-none tracking-tight ${scrolled ? 'text-brand-navy' : 'text-brand-navy'}`}>INSTITUTO GORETE REZENDE</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-taupe font-bold">Educação que Transforma</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <a href="#inicio" className="text-[13px] font-bold uppercase tracking-widest text-[#4A4A4A] hover:text-brand-taupe transition-colors">Institucional</a>
            <a href="#cursos" className="text-[13px] font-bold uppercase tracking-widest text-[#4A4A4A] hover:text-brand-taupe transition-colors">Graduação</a>
            <a href="#sobre" className="text-[13px] font-bold uppercase tracking-widest text-[#4A4A4A] hover:text-brand-taupe transition-colors">Pós-Graduação</a>
            <button 
              onClick={openWhatsApp}
              className="px-8 py-2.5 border-2 border-brand-taupe text-brand-taupe rounded-full text-[13px] font-bold uppercase tracking-widest hover:bg-brand-taupe hover:text-white transition-all"
            >
              Portal do Aluno
            </button>
          </div>

          <button className="md:hidden text-brand-navy" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} className={scrolled ? 'text-brand-navy' : 'text-white'} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-brand-navy">Início</a>
              <a href="#cursos" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-brand-navy">Cursos</a>
              <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-brand-navy">Sobre</a>
              <button 
                onClick={() => { openWhatsApp(); setIsMenuOpen(false); }}
                className="bg-brand-navy text-white py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2"
              >
                Inicie Sua Jornada <MessageCircle size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-gradient-to-r from-brand-bg to-[#F7F5F0]">
        <div className="relative z-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-border">
              <span className="w-2 h-2 bg-brand-taupe rounded-full animate-pulse" />
              <span className="text-brand-taupe text-[11px] font-bold tracking-[0.2em] uppercase">Polo UniCesumar • Nota Máxima MEC</span>
            </div>
            <h1 className="font-serif text-6xl md:text-7xl text-brand-navy leading-[1.1] tracking-tight">
              Construa sua <span className="italic text-brand-taupe underline decoration-brand-taupe/20 underline-offset-8">conquista</span> profissional.
            </h1>
            <p className="text-[#5A5A5A] text-lg md:text-xl max-w-lg leading-relaxed">
              Suporte humanizado e estrutura moderna para transformar o seu esforço em carreira. Há 8 anos democratizando o ensino superior.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={openWhatsApp}
                className="bg-[#25D366] text-white px-10 py-5 rounded-full font-bold shadow-xl shadow-green-200/50 hover:scale-105 transition-all flex items-center justify-center gap-3 group"
              >
                CONSULTA PELO WHATSAPP <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('cursos')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-brand-navy text-brand-navy px-10 py-5 rounded-full font-bold hover:bg-brand-navy hover:text-white transition-all uppercase tracking-widest text-sm"
              >
                Ver Cursos
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden md:block relative"
          >
             <div className="aspect-[4/5] bg-brand-navy rounded-t-[140px] rounded-b-lg overflow-hidden relative shadow-[0_32px_64px_-16px_rgba(15,23,42,0.3)] group border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
                  alt="Student Success"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-navy/20 to-brand-navy/80" />
                
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl">
                  <p className="text-white font-serif italic text-xl mb-4 leading-relaxed tracking-wide">
                    "A ponte entre o seu esforço e a sua conquista profissional."
                  </p>
                  <div className="h-px bg-white/30 mb-4" />
                  <div className="flex justify-between items-center text-white/80 text-[10px] tracking-[0.2em] uppercase font-bold">
                    <span>Piracuruca - PI</span>
                    <span className="text-brand-gold">8+ Anos de História</span>
                  </div>
                </div>
             </div>
             
             {/* Floating Badge */}
             <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold rounded-full flex flex-col items-center justify-center text-brand-navy shadow-2xl border-4 border-white transform rotate-12">
               <span className="text-3xl font-serif font-bold leading-none">100+</span>
               <span className="text-[9px] font-black uppercase tracking-widest mt-1">Cursos Ativos</span>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Key Areas Grid */}
      <section className="bg-brand-navy flex flex-col md:flex-row border-t border-white/10 overflow-hidden">
        {[
          { num: '01', area: 'Saúde', title: 'Fisioterapia & Farmácia', desc: 'Laboratórios Especializados' },
          { num: '02', area: 'Gestão', title: 'Adm & Marketing', desc: 'Carreiras de Liderança' },
          { num: '03', area: 'Educação', title: 'Pedagogia & Licenciaturas', desc: 'Formação de Educadores' },
          { num: '04', area: 'Tecnologia', title: 'Engenharias & TI', desc: 'Inovação & Futuro' }
        ].map((item, i) => (
          <div key={i} className="flex-1 min-h-[160px] flex flex-col justify-center px-12 border-b md:border-b-0 md:border-r border-white/5 hover:bg-white/5 transition-all group cursor-pointer py-8">
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.3em] mb-3">{item.num}. {item.area}</span>
            <h3 className="text-white font-serif text-xl mb-1 group-hover:text-brand-gold transition-colors">{item.title}</h3>
            <p className="text-white/40 text-[11px] font-medium tracking-wide">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Mission Section */}
      <section id="sobre" className="py-32 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="aspect-square rounded-sm overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
                    alt="Infraestrutura"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-brand-navy p-10 rounded-sm shadow-2xl max-w-[320px] hidden lg:block border-l-4 border-brand-gold">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-sm bg-white/10 flex items-center justify-center text-brand-gold">
                      <Stethoscope size={24} />
                    </div>
                    <span className="text-white font-serif text-xl">Prática Real</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed font-medium">
                    Laboratórios especializados para cursos de Biomedicina, Farmácia, Fisioterapia e Terapia Ocupacional.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-8">
              <div>
                <div className="inline-flex items-center gap-3 px-3 py-1 bg-brand-cream rounded-full mb-6">
                  <span className="w-1.5 h-1.5 bg-brand-taupe rounded-full" />
                  <span className="text-brand-taupe text-[10px] font-black uppercase tracking-[0.2em]">Nossa Missão</span>
                </div>
                <h2 className="font-serif text-5xl md:text-6xl text-brand-navy leading-[1.1] mb-8 tracking-tight">
                  A ponte entre o seu <span className="italic text-brand-taupe">esforço</span> e a sua conquista.
                </h2>
              </div>
              
              <div className="space-y-6 text-[#5A5A5A] leading-relaxed text-lg font-medium">
                <p>
                  O Instituto Educacional Gorete Rezende nasceu do sonho de democratizar o acesso ao ensino de qualidade em Piracuruca e região. Com mais de 8 anos de história, consolidamos-nos como um dos principais polos de apoio presencial da UniCesumar.
                </p>
                <p>
                  Atuamos com foco no suporte humanizado ao aluno, oferecendo uma estrutura moderna que une tradição e inovação para preparar profissionais prontos para enfrentar os desafios do mercado de trabalho global.
                </p>
              </div>
              
              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  'Suporte Humanizado',
                  'Polo Oficial UniCesumar',
                  'Infraestrutura Moderna',
                  'Nota Máxima MEC'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="font-bold text-brand-navy text-sm uppercase tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="cursos" className="py-32 bg-brand-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(197,162,103,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-20">
            <div className="text-brand-gold font-black text-[10px] uppercase tracking-[0.4em] mb-6">Excelência Acadêmica</div>
            <h2 className="font-serif text-5xl md:text-7xl text-white mb-6 tracking-tight leading-tight">Explore o seu potencial ilimitado</h2>
            <p className="text-white/40 text-xl font-medium max-w-xl">
              Portfólio completo com mais de 100 opções de cursos em diferentes níveis de formação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-10 rounded-sm ${cat.bg} flex flex-col h-full group hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] transition-all duration-500`}
              >
                <div className="mb-10 transform group-hover:scale-110 transition-transform duration-500">{cat.icon}</div>
                <div className="mb-2">
                  <h3 className="font-serif text-2xl font-bold tracking-tight">{cat.title}</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40 mt-1">{cat.subtitle}</p>
                </div>
                <div className="h-px w-full bg-current opacity-10 my-8" />
                <div className="flex-grow space-y-8">
                  {cat.courses.map((course, cIdx) => (
                    <div key={cIdx} className="group/item">
                      <div className="text-[10px] font-black mb-2 opacity-40 uppercase tracking-widest group-hover/item:text-brand-taupe transition-colors">{course.area}</div>
                      <p className="text-sm leading-relaxed opacity-60 font-medium italic group-hover/item:opacity-100 transition-opacity">{course.list}</p>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={openWhatsApp}
                  className="mt-10 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] hover:gap-5 transition-all"
                >
                  Saiba Mais <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 flex flex-col items-center">
             <button 
                onClick={openWhatsApp}
                className="bg-brand-gold text-brand-navy px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center gap-4 shadow-2xl shadow-brand-gold/20"
              >
                Solicite a Grade Completa <MessageCircle size={18} fill="currentColor" />
              </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div>
                <div className="text-brand-taupe font-black text-[10px] uppercase tracking-[0.4em] mb-6">Por que nós?</div>
                <h2 className="font-serif text-5xl md:text-6xl text-brand-navy mb-4 tracking-tight leading-none">O padrão ouro da <br /><span className="italic text-brand-taupe">educação</span> regional</h2>
              </div>
              
              <div className="grid gap-12">
                {[
                  { icon: <Award className="w-8 h-8" />, title: 'Nota Máxima no MEC', desc: 'Selo de excelência reconhecido nacionalmente pela parceria com a UniCesumar.' },
                  { icon: <Globe className="w-8 h-8" />, title: 'Flexibilidade Absoluta', desc: 'Estude de onde quiser e no seu próprio ritmo através da nossa plataforma EAD premiada.' },
                  { icon: <Users className="w-8 h-8" />, title: 'Suporte Elite Local', desc: 'Acompanhamento presencial por profissionais focados no seu sucesso em Piracuruca.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-sm bg-brand-cream flex items-center justify-center text-brand-taupe group-hover:bg-brand-navy group-hover:text-brand-gold transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-2xl text-brand-navy mb-2 tracking-tight">{item.title}</h4>
                      <p className="text-[#5A5A5A] leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-2xl border-8 border-white group">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" 
                  alt="Alunos"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>
              <div className="absolute -bottom-12 -left-12 max-w-[340px] bg-white p-10 shadow-2xl border-t-8 border-brand-gold rounded-sm hidden lg:block">
                 <p className="text-brand-navy font-serif italic text-2xl mb-4 leading-relaxed">
                   "A educação é a arma mais poderosa que você pode usar para mudar o mundo."
                 </p>
                 <div className="text-brand-taupe font-black text-[10px] uppercase tracking-widest">Nelson Mandela</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-32 bg-brand-cream/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-sm shadow-[0_48px_96px_-24px_rgba(0,0,0,0.08)] overflow-hidden grid md:grid-cols-5 border border-brand-border">
            <div className="md:col-span-2 bg-brand-navy p-16 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
              <h3 className="font-serif text-4xl mb-12 tracking-tight">Fale com um <br /><span className="text-brand-gold">especialista</span></h3>
              
              <div className="space-y-12">
                {[
                  { icon: <MapPin className="text-brand-gold" size={24} />, label: 'Endereço', text: 'Rua Martins Afonso de Sousa, 154 - Três Lagoas, Piracuruca - PI.' },
                  { icon: <Phone className="text-brand-gold" size={24} />, label: 'Telefones', text: '(86) 99948-6289 / (86) 99945-5705' },
                  { icon: <Instagram className="text-brand-gold" size={24} />, label: 'Instagram', text: `@${INSTAGRAM_HANDLE}`, link: INSTAGRAM_URL },
                  { icon: <Facebook className="text-brand-gold" size={24} />, label: 'Facebook', text: 'Instituto Gorete Rezende', link: FACEBOOK_URL }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-black text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2 opacity-80">{item.label}</div>
                      {item.link ? (
                        <a href={item.link} target="_blank" className="text-lg font-medium hover:text-brand-gold transition-colors">{item.text}</a>
                      ) : (
                        <p className="text-lg font-medium leading-relaxed">{item.text}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-20">
                <button 
                   onClick={openWhatsApp}
                   className="w-full bg-brand-gold text-brand-navy py-6 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-white transition-all flex items-center justify-center gap-4 group"
                >
                  Iniciar Consultoria <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="md:col-span-3 h-[400px] md:h-auto relative bg-[#f0f0f0]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1988.5413!2d-41.7107!3d-3.9284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNTUnNDIuMiJTIDQxwrA0MiczOC41Ilc!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
                className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-1000" 
                loading="lazy" 
                title="Localização"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-navy pt-32 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="md:col-span-2 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white flex items-center justify-center rounded-sm overflow-hidden p-1">
                  <img src={LOGO_URL} alt="Instituto Gorete Rezende" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-2xl leading-none tracking-tight">INSTITUTO GORETE REZENDE</h4>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mt-1">Educação que Transforma</p>
                </div>
              </div>
              <p className="text-white/40 max-w-sm text-lg leading-relaxed font-medium">
                Unindo tradição e inovação para democratizar o ensino superior em Piracuruca através do selo de excelência UniCesumar.
              </p>
              <div className="flex gap-4">
                <a href={INSTAGRAM_URL} target="_blank" className="w-14 h-14 rounded-sm border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all duration-500">
                  <Instagram size={24} />
                </a>
                <a href={FACEBOOK_URL} target="_blank" className="w-14 h-14 rounded-sm border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all duration-500">
                  <Facebook size={24} />
                </a>
                <button onClick={openWhatsApp} className="w-14 h-14 rounded-sm border border-white/10 flex items-center justify-center hover:bg-[#25D366] transition-all duration-500">
                  <MessageCircle size={24} />
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-8 text-brand-gold tracking-tight">Institucional</h4>
              <ul className="space-y-5 text-white/50 font-bold text-[13px] uppercase tracking-widest">
                <li><a href="#inicio" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#cursos" className="hover:text-white transition-colors">Portfólio de Cursos</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">História do Instituto</a></li>
                <li><a href="#contato" className="hover:text-white transition-colors">Fale Conosco</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-8 text-brand-gold tracking-tight">Níveis</h4>
              <ul className="space-y-5 text-white/50 font-medium text-lg leading-tight">
                <li>Graduação EAD & Híbrida</li>
                <li>Pós-Graduação Elite</li>
                <li>Técnicos (12 meses)</li>
                <li>Cursos Profissionalizantes</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-white/30 text-[11px] font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} Instituto Educacional Gorete Rezende. <br className="md:hidden" /> Excelência em Ensino Superior.
            </div>
            <div className="flex items-center gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <img src="https://logodownload.org/wp-content/uploads/2021/11/mec-logo-0.png" alt="MEC" className="h-10 invert" referrerPolicy="no-referrer" />
              <div className="h-8 w-px bg-white/20" />
              <img src="https://cdn.unicesumar.edu.br/unicesumar-v3/site/assets/logo-white.svg" alt="UniCesumar" className="h-8" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </footer>
      <AIAssistant 
        instagramUrl={INSTAGRAM_URL}
        facebookUrl={FACEBOOK_URL}
        whatsappNumber={WHATSAPP_NUMBER}
        logoUrl={LOGO_URL}
      />
    </div>
  );
}

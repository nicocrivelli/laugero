import React, { useState, useEffect, useRef } from 'react';
import { Phone, MapPin, Menu, X, ArrowRight, ArrowLeft, Instagram, Facebook, Mail, CheckCircle, Clock, ChevronDown, Maximize2, XCircle } from 'lucide-react';

/* ==========================================================================
  SECCIÓN DE CONFIGURACIÓN Y DATOS (EDITAR AQUÍ)
  ==========================================================================
*/

// 1. CONFIGURACIÓN GENERAL DE LA EMPRESA
const COMPANY_INFO = {
  name: "Laugero Desarrollos",
  shortName: "LAUGERO",
  subtitle: "DESARROLLOS",
  whatsappNumber: "5492611234567", // Formato internacional sin +
  email: "ventas@laugero.com",
  address: "Av. España 1234, Ciudad, Mendoza, Argentina",
  schedule: "Lun - Vie: 9:00 - 18:00",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  }
};

// 2. CONFIGURACIÓN DEL LOGO
// Si useImage es true, se intentará usar imageUrl. Si falla o es false, se usará la letra.
const COMPANY_LOGO = {
  useImage: true, // Cambiar a true para usar una imagen
  imageUrl: "/img/logo.png", // URL de tu logo (Asegurate que esté en la carpeta public)
  placeholderLetter: "L" // Letra que aparece en el círculo si no hay imagen
};

// 3. COLORES Y ESTILOS
const THEME = {
  primary: "#7D1D26", // Bordo Institucional
  primaryDark: "#5e161d",
  secondary: "#C6A87C", // Dorado
  bgLight: "#F5F0EB", // Beige fondo
  bgDark: "#1a0507", // Footer y fondos oscuros
  textDark: "#1f1f1f"
};

// 4. DATOS DE LOS PROYECTOS
const PROJECTS_DATA = [
  {
    id: 1,
    name: "Civit Avenue",
    category: "Edificio Residencial",
    status: "En Construcción",
    location: "Av. Emilio Civit, Mendoza",
    description: "La máxima expresión de lujo en la avenida más emblemática de Mendoza. Departamentos de planta completa con vistas panorámicas a la montaña y al parque General San Martín.",
    features: ["Pisos exclusivos de 250m2", "Rooftop con piscina infinita", "Seguridad 24hs", "Terminaciones de mármol", "Cava de vinos", "Gimnasio"],
    image: "img/civit-avenue.png",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: 2,
    name: "Terra Malva",
    category: "Barrio Privado",
    status: "Venta de Lotes",
    location: "Luján de Cuyo, Mendoza",
    description: "Tu hogar en un lugar soñado. Un barrio privado diseñado para conectar con la naturaleza sin perder la cercanía a la ciudad. Vistas privilegiadas al Cordón del Plata.",
    features: ["Portal de ingreso jerarquizado", "Lagunas recreativas", "Seguridad privada", "Club House", "Canchas de tenis", "Senda aeróbica"],
    image: "img/terra-malva.png",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: 3,
    name: "Icon Besares",
    category: "Usos Mixtos",
    status: "Lanzamiento",
    location: "Chacras de Coria",
    description: "Innovación y diseño en el corazón de Chacras. Un complejo que combina oficinas premium, locales comerciales y residencias de alta gama.",
    features: ["Oficinas AAA", "Parking subterráneo", "Paseo comercial", "Diseño sustentable", "Rooftop bar", "Seguridad integral"],
    image: "img/icon-besares.png",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: 4,
    name: "Torres Cardinales",
    category: "Complejo Residencial",
    status: "Finalizado",
    location: "Godoy Cruz",
    description: "Vida urbana con estilo. Departamentos de 1 y 2 dormitorios ideales para inversión o primera vivienda, con amenities funcionales.",
    features: ["SUM con churrasqueras", "Gimnasio", "Cocheras cubiertas", "Conectividad", "Laundry", "Bajas expensas"],
    image: "img/torres-cardinales.png",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: 5,
    name: "Villa Roble",
    category: "Barrio Residencial",
    status: "Últimos Lotes",
    location: "Maipú",
    description: "Tranquilidad y familia. Un entorno consolidado con arboledas añosas y todos los servicios subterráneos listos para construir.",
    features: ["Servicios subterráneos", "Calles asfaltadas", "Entorno familiar", "Escritura inmediata", "Plazas de juegos", "Seguridad"],
    image: "img/villa-roble.png",
    gallery: [
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: 6,
    name: "Torre Thays",
    category: "Edificio Premium",
    status: "Proyecto",
    location: "Capital",
    description: "El nuevo ícono del skyline mendocino. Arquitectura de vanguardia con plantas flexibles y tecnología domótica integrada.",
    features: ["Domótica", "Piscina climatizada", "Vistas 360", "Concierge 24hs", "Spa & Wellness", "Business Center"],
    image: "img/torre-thays.png",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&q=80&w=1200"
    ]
  }
];

// 5. ASSETS VISUALES
const ASSETS = {
  heroVideoPoster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000",
  patterns: {
    carbon: "https://www.transparenttextures.com/patterns/carbon-fibre.png",
    cubes: "https://www.transparenttextures.com/patterns/cubes.png",
    felt: "https://www.transparenttextures.com/patterns/black-felt.png"
  }
};

/* ==========================================================================
  FIN DE SECCIÓN EDITABLE - CÓDIGO DE LA APLICACIÓN
  ==========================================================================
*/

// --- UTILIDADES Y HOOKS ---

const useOnScreen = (options) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, visible];
};

const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [ref, visible] = useOnScreen({ threshold: 0.5 });

  useEffect(() => {
    if (!visible) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, visible]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// --- ESTILOS INLINE ---
const styles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up {
    animation: fadeUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
  }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

// --- COMPONENTES AUXILIARES ---

// MODIFICADO: Logo ahora muestra imagen Y texto
const Logo = ({ scrolled }) => {
  const [imgError, setImgError] = useState(false);

  // Reiniciar estado de error si cambia la URL
  useEffect(() => {
    setImgError(false);
  }, [COMPANY_LOGO.imageUrl]);

  const showImage = COMPANY_LOGO.useImage && !imgError;

  return (
    <div className="flex items-center gap-3 group">
      {/* 1. Parte Gráfica: Imagen o Placeholder */}
      {showImage ? (
        <img 
          src={COMPANY_LOGO.imageUrl} 
          alt={COMPANY_INFO.name} 
          className="h-12 w-auto object-contain transition-all duration-300"
          onError={() => setImgError(true)} // Si falla la imagen, activamos el error para mostrar el placeholder
        />
      ) : (
        <div className={`w-12 h-12 transition-all duration-500 group-hover:bg-[#C6A87C] bg-[#7D1D26] flex items-center justify-center text-white font-serif font-bold text-2xl shadow-lg`}>
          {COMPANY_LOGO.placeholderLetter}
        </div>
      )}

      {/* 2. Parte Texto: Siempre visible al lado de la imagen/icono */}
      <div className="flex flex-col">
        <span className={`font-extrabold tracking-[0.2em] text-xl leading-none transition-colors duration-300 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
          {COMPANY_INFO.shortName}
        </span>
        <span className={`text-[0.6rem] tracking-[0.4em] uppercase mt-1 transition-colors duration-300 ${scrolled ? 'text-[#7D1D26]' : 'text-gray-200'}`}>
          {COMPANY_INFO.subtitle}
        </span>
      </div>
    </div>
  );
};

const Lightbox = ({ images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const next = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center animate-fade-in" onClick={onClose}>
      <button onClick={onClose} className="absolute top-6 right-6 text-white hover:text-[#7D1D26] transition"><XCircle size={40}/></button>
      <button onClick={prev} className="absolute left-4 md:left-10 text-white hover:text-[#C6A87C] transition p-4"><ArrowLeft size={40}/></button>
      <div className="max-w-[90vw] max-h-[90vh]">
        <img src={images[currentIndex]} alt="Gallery" className="max-w-full max-h-[85vh] object-contain shadow-2xl" onClick={(e) => e.stopPropagation()}/>
        <div className="text-white text-center mt-4 tracking-widest text-sm font-light">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
      <button onClick={next} className="absolute right-4 md:right-10 text-white hover:text-[#C6A87C] transition p-4"><ArrowRight size={40}/></button>
    </div>
  );
};

// --- COMPONENTES PRINCIPALES ---

const Navbar = ({ onNavigate, mobileMenuOpen, setMobileMenuOpen, scrolled }) => (
  <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'}`}>
    <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}>
           <Logo scrolled={scrolled} />
        </div>

        <div className="hidden md:flex space-x-12 items-center">
          {['Inicio', 'Desarrollos', 'Trayectoria', 'Contacto'].map((item) => (
            <button 
              key={item}
              onClick={() => onNavigate(item === 'Inicio' ? 'home' : item === 'Trayectoria' ? 'stats' : item === 'Desarrollos' ? 'projects' : 'contact')} 
              className={`text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300 relative group ${scrolled ? 'text-gray-800' : 'text-white/90'}`}
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#C6A87C] transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          
          <a 
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank" 
            rel="noopener noreferrer"
            className={`border px-6 py-2 transition-all duration-300 text-sm font-bold uppercase tracking-widest hover:bg-[#7D1D26] hover:border-[#7D1D26] hover:text-white
              ${scrolled ? 'border-[#7D1D26] text-[#7D1D26]' : 'border-white text-white'}`}
          >
            WhatsApp
          </a>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`${scrolled ? 'text-gray-900' : 'text-white'}`}>
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Menu Panel */}
    <div className={`md:hidden fixed inset-0 bg-[#2a080c] z-40 transform transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex items-center justify-center`}>
       <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-white"><X size={32}/></button>
       <div className="flex flex-col items-center space-y-8">
          {['Inicio', 'Desarrollos', 'Contacto'].map((item) => (
            <button 
              key={item}
              onClick={() => { onNavigate(item === 'Inicio' ? 'home' : item === 'Desarrollos' ? 'projects' : 'contact'); setMobileMenuOpen(false); }} 
              className="text-2xl font-serif text-white hover:text-[#C6A87C] transition-colors"
            >
              {item}
            </button>
          ))}
       </div>
    </div>
  </nav>
);

const Hero = ({ onNavigate }) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#1a0507]">
      <div className="absolute inset-0 z-0">
         <div className="w-full h-full relative">
            <img 
              src={ASSETS.heroVideoPoster} 
              alt="Background" 
              className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_15s_ease-in-out_infinite]"
            />
            <div className="absolute inset-0 bg-black/40"></div>
         </div>
         <div className="absolute inset-0 bg-gradient-to-t from-[#2a080c] via-[#2a080c]/60 to-transparent"></div>
         <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.patterns.carbon})`, opacity: 0.1 }}></div>
      </div>
      
      <div className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1000 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="inline-block mb-6 border-b border-[#C6A87C] pb-2">
            <span className="text-[#C6A87C] font-bold tracking-[0.4em] uppercase text-sm md:text-base">Excelencia Inmobiliaria</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 leading-tight font-serif tracking-tight drop-shadow-2xl">
          Construyendo <br/>
          <span className="italic font-light text-[#f0f0f0]">Legado & Futuro</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
          Más que propiedades, desarrollamos escenarios de vida con los más altos estándares de calidad en Mendoza.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => onNavigate('projects')}
            className="group relative px-10 py-4 bg-[#7D1D26] overflow-hidden rounded-sm shadow-2xl transition-all duration-300 hover:shadow-[#7D1D26]/40"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative text-white font-bold uppercase tracking-[0.2em] text-sm">Ver Colección</span>
          </button>
          
          <button 
            onClick={() => onNavigate('stats')}
            className="flex items-center gap-3 text-white/80 hover:text-[#C6A87C] transition-colors uppercase text-sm tracking-[0.2em] font-semibold"
          >
            <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center">
                <ChevronDown size={16} className="animate-bounce"/>
            </div>
            Descubrir Más
          </button>
        </div>
      </div>
    </div>
  );
};

const SectionHeading = ({ subtitle, title, centered = true }) => {
    const [ref, visible] = useOnScreen({ threshold: 0.1 });
    
    return (
        <div ref={ref} className={`mb-16 ${centered ? 'text-center' : 'text-left'} transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-[#C6A87C] font-bold tracking-[0.3em] uppercase text-xs block mb-4">{subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1f1f1f] leading-tight">
                {title}
            </h2>
            {centered && <div className="w-24 h-[1px] bg-[#7D1D26] mx-auto mt-8 relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#7D1D26] rotate-45"></div>
            </div>}
        </div>
    );
};

const ProjectCard = ({ project, onClick, index }) => {
    const [ref, visible] = useOnScreen({ threshold: 0.1 });

    return (
      <div 
        ref={ref}
        className={`group relative h-[600px] w-full cursor-pointer overflow-hidden transition-all duration-1000 ease-out`}
        style={{ transitionDelay: `${index * 150}ms`, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)' }}
        onClick={() => onClick(project)}
      >
        <div className="absolute inset-0 bg-gray-900 transition-transform duration-700 group-hover:scale-105">
            <img 
                src={project.image} 
                alt={project.name} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-50 transition-opacity duration-700"
            />
        </div>
        
        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent">
            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <div className="flex items-center gap-3 mb-3 opacity-100 transition-opacity duration-500 delay-100">
                    <span className="px-3 py-1 bg-[#C6A87C] text-white text-[10px] uppercase tracking-widest font-bold shadow-md">
                        {project.status}
                    </span>
                    <span className="text-white/90 text-xs uppercase tracking-widest flex items-center font-semibold text-shadow">
                        <MapPin size={12} className="mr-1 text-[#C6A87C]"/> {project.location.split(',')[0]}
                    </span>
                </div>
                
                <h3 className="text-4xl font-serif text-white mb-2 relative inline-block drop-shadow-md">
                    {project.name}
                    <span className="block w-0 group-hover:w-full h-[1px] bg-[#C6A87C] transition-all duration-500 absolute -bottom-2"></span>
                </h3>
                
                <p className="text-gray-200 text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 line-clamp-3 font-normal tracking-wide leading-relaxed max-w-md">
                    {project.description}
                </p>
                
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                    <span className="text-[#C6A87C] text-xs uppercase tracking-[0.2em] border-b border-[#C6A87C] pb-1 font-bold">
                        Ver Detalles
                    </span>
                </div>
            </div>
        </div>
      </div>
    );
};

const ProjectDetail = ({ project, onBack }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const galleryRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const whatsappMessage = `Hola, quisiera agendar una reunión para conocer más sobre el proyecto premium *${project.name}*.`;
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="bg-[#F5F0EB] min-h-screen">
      {lightboxOpen && <Lightbox images={project.gallery} initialIndex={lightboxIndex} onClose={() => setLightboxOpen(false)} />}
      
      <div className="relative h-[80vh]">
        {/* Back Button positioned on image */}
        <button 
          onClick={onBack} 
          className="absolute top-24 left-4 md:left-12 z-20 text-white font-bold tracking-widest uppercase text-xs hover:text-[#C6A87C] flex items-center drop-shadow-md transition-colors"
        >
            <ArrowLeft size={16} className="mr-2" /> Volver a Desarrollos
        </button>

        <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0EB] via-transparent to-black/40"></div>
        
        <div className="absolute bottom-0 left-0 w-full px-4 md:px-12 pb-12 md:pb-24 animate-fade-up">
           <div className="max-w-[95%] mx-auto">
             <span className="text-white font-bold tracking-[0.3em] uppercase bg-[#7D1D26] px-4 py-2 inline-block mb-6 text-xs shadow-lg">{project.category}</span>
             <h1 className="text-6xl md:text-8xl font-serif text-[#1f1f1f] mb-4 drop-shadow-sm">{project.name}</h1>
             <div className="flex items-center text-gray-800 font-light tracking-wide text-xl">
               <MapPin size={24} className="mr-3 text-[#7D1D26]" /> {project.location}
             </div>
           </div>
        </div>
      </div>

      {/* Container Principal */}
      <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative items-start">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-8 animate-fade-up delay-200">
            <h3 className="text-3xl font-serif text-[#7D1D26] mb-8 italic border-l-4 border-[#C6A87C] pl-6">" {project.description} "</h3>
            
            <div className="prose prose-xl text-gray-600 font-light leading-loose mb-16">
                <p>
                    En <strong>{project.name}</strong>, cada detalle ha sido cuidadosamente seleccionado para ofrecer una experiencia de vida superior. 
                    Desde la orientación estratégica para aprovechar la luz natural de Mendoza, hasta la selección de materiales nobles que envejecen con elegancia.
                </p>
                <p>
                    Este desarrollo no es solo una inversión inmobiliaria, es una apuesta a un estilo de vida donde la seguridad, el confort y la estética se fusionan.
                </p>
            </div>
          </div>

          {/* Sticky Sidebar (Right) - FIXED */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit z-10">
            <div className="bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-t-4 border-[#7D1D26]">
                <div className="text-center mb-8 pb-8 border-b border-gray-100">
                    <span className="text-gray-400 text-xs uppercase tracking-widest block mb-2">Estado del proyecto</span>
                    <div className="text-2xl font-serif text-[#1f1f1f]">{project.status}</div>
                </div>

                <div className="space-y-4 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Interés Directo</h4>
                    <a 
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center bg-[#7D1D26] hover:bg-[#5e161d] text-white py-4 font-bold uppercase tracking-[0.1em] text-xs transition-all duration-300 shadow-lg gap-2"
                    >
                        <Phone size={16} /> Consultar por WhatsApp
                    </a>
                    <a 
                        href={`mailto:${COMPANY_INFO.email}?subject=Consulta por ${project.name}`}
                        className="w-full flex items-center justify-center bg-[#1f1f1f] hover:bg-[#333] text-white py-4 font-bold uppercase tracking-[0.1em] text-xs transition-all duration-300 shadow-lg gap-2"
                    >
                         <Mail size={16} /> Enviar Email
                    </a>
                </div>
                
                <p className="text-center text-xs text-gray-400 italic">
                    Un asesor especializado se pondrá en contacto en menos de 24hs.
                </p>
              </div>
          </div>
        </div>
      </div>

      {/* Full Width Amenities Section */}
      <div className="w-full bg-[#1f1f1f] text-white py-24 relative overflow-hidden">
         <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.patterns.cubes})`, opacity: 0.1 }}></div>
         <div className="max-w-[95%] mx-auto px-4 relative z-10">
            <SectionHeading subtitle="Vida Premium" title="Amenities & Servicios" centered={false} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start p-6 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-300 group">
                        <CheckCircle className="text-[#C6A87C] mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                        <div>
                            <span className="text-lg font-light tracking-wide">{feature}</span>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </div>

      {/* Full Width Gallery Slider */}
      <div className="w-full py-24 bg-white overflow-hidden">
        <div className="max-w-[95%] mx-auto px-4 mb-12 flex justify-between items-end">
             <SectionHeading subtitle="Visuales" title="Galería del Proyecto" centered={false} />
             <div className="flex gap-4 mb-16 hidden md:flex">
                <button onClick={() => scrollGallery('left')} className="p-4 border border-gray-200 hover:bg-[#7D1D26] hover:text-white hover:border-[#7D1D26] transition-all rounded-full"><ArrowLeft size={20}/></button>
                <button onClick={() => scrollGallery('right')} className="p-4 border border-gray-200 hover:bg-[#7D1D26] hover:text-white hover:border-[#7D1D26] transition-all rounded-full"><ArrowRight size={20}/></button>
             </div>
        </div>
        
        <div 
            ref={galleryRef}
            className="flex overflow-x-auto gap-6 px-4 md:px-12 pb-10 no-scrollbar snap-x snap-mandatory"
        >
            {project.gallery.map((img, idx) => (
            <div 
                key={idx} 
                className="flex-none w-[85vw] md:w-[600px] h-[400px] relative group cursor-pointer snap-center"
                onClick={() => openLightbox(idx)}
            >
                <img src={img} alt={`${project.name} ${idx}`} className="w-full h-full object-cover shadow-lg transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Maximize2 className="text-white drop-shadow-lg" size={48} />
                </div>
            </div>
            ))}
        </div>
        <p className="text-center text-gray-400 text-sm md:hidden mt-4">Desliza para ver más</p>
      </div>
    </div>
  );
};

const StatsSection = () => {
    return (
        <section id="stats-section" className="bg-[#2a080c] text-white py-32 relative overflow-hidden">
            <div className="absolute inset-0" style={{ backgroundImage: `url(${ASSETS.patterns.felt})`, opacity: 0.2 }}></div>
            
            <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div>
                        <span className="text-[#C6A87C] font-bold tracking-[0.3em] uppercase text-sm block mb-4">Nuestra Historia</span>
                        <h2 className="text-5xl md:text-6xl font-serif leading-none mb-8">
                            40 Años <br/> 
                            <span className="text-gray-500 italic text-4xl">de trayectoria impecable.</span>
                        </h2>
                        <p className="text-gray-400 font-light leading-relaxed text-lg mb-10 border-l border-[#C6A87C] pl-6">
                            Laugero Desarrollos nació con la visión de transformar el paisaje urbano de Mendoza. 
                            Cuatro décadas después, seguimos construyendo sobre los cimientos de la honestidad, 
                            la calidad constructiva y el compromiso con nuestros inversores.
                        </p>
                        <div className="flex items-center gap-4">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100" alt="CEO" className="w-16 h-16 rounded-full grayscale object-cover border-2 border-[#7D1D26]" />
                            <div>
                                <div className="font-serif text-lg">Ing. Carlos Laugero</div>
                                <div className="text-xs text-[#C6A87C] uppercase tracking-widest">Fundador</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-8">
                        <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-center group hover:bg-white/10 transition duration-500">
                            <div className="text-4xl md:text-6xl font-bold text-white mb-2 group-hover:text-[#C6A87C] transition-colors">
                                <AnimatedCounter end={40} />
                            </div>
                            <div className="text-xs text-gray-400 uppercase tracking-[0.2em]">Años de Experiencia</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-center group hover:bg-white/10 transition duration-500 mt-12 md:mt-0">
                            <div className="text-4xl md:text-6xl font-bold text-white mb-2 group-hover:text-[#C6A87C] transition-colors">
                                <AnimatedCounter end={50} suffix="+" />
                            </div>
                            <div className="text-xs text-gray-400 uppercase tracking-[0.2em]">Obras Finalizadas</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-center group hover:bg-white/10 transition duration-500">
                            <div className="text-4xl md:text-6xl font-bold text-white mb-2 group-hover:text-[#C6A87C] transition-colors">
                                <AnimatedCounter end={100} suffix="%" />
                            </div>
                            <div className="text-xs text-gray-400 uppercase tracking-[0.2em]">Cumplimiento</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 text-center group hover:bg-white/10 transition duration-500 mt-12 md:mt-0">
                            <div className="text-4xl md:text-6xl font-bold text-white mb-2 group-hover:text-[#C6A87C] transition-colors">
                                <AnimatedCounter end={12} />
                            </div>
                            <div className="text-xs text-gray-400 uppercase tracking-[0.2em]">Barrios Privados</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ContactSection = () => (
    <div className="relative py-24 bg-[#F5F0EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            <div className="bg-white shadow-2xl p-10 md:p-16 border-t-8 border-[#7D1D26]">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif text-[#1f1f1f] mb-4">Inicie su Proyecto de Vida</h2>
                    <p className="text-gray-500 font-light">Complete el formulario para recibir asesoramiento exclusivo.</p>
                </div>
                
                <form className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="relative group">
                            <input type="text" placeholder="Ej: Juan Pérez" className="block py-4 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#7D1D26] peer placeholder-gray-400" required />
                            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#7D1D26] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Nombre Completo</label>
                        </div>
                        <div className="relative group">
                            <input type="tel" placeholder="Ej: +54 9 261 123 4567" className="block py-4 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#7D1D26] peer placeholder-gray-400" required />
                            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#7D1D26] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Teléfono</label>
                        </div>
                    </div>
                    <div className="relative group">
                        <input type="email" placeholder="Ej: contacto@email.com" className="block py-4 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#7D1D26] peer placeholder-gray-400" required />
                        <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#7D1D26] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Correo Electrónico</label>
                    </div>
                    <div className="relative group">
                        <textarea placeholder="Ej: Estoy interesado en el proyecto Terra Malva..." rows="3" className="block py-4 px-0 w-full text-sm text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#7D1D26] peer placeholder-gray-400" required></textarea>
                        <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#7D1D26] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Mensaje</label>
                    </div>
                    
                    <div className="text-center pt-6">
                        <button type="button" className="bg-[#1f1f1f] text-white px-12 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#7D1D26] transition-colors duration-500 shadow-lg w-full md:w-auto">
                            Enviar Consulta
                        </button>
                    </div>
                </form>
            </div>
        </div>
        
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#e8dccf] opacity-30 z-0"></div>
    </div>
);

const Footer = () => (
    <footer className="bg-[#1a0507] text-white pt-24 pb-12 border-t border-[#7D1D26]/20">
        <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-3 mb-8">
                        {/* Footer Logo Logic */}
                        {COMPANY_LOGO.useImage ? (
                            <img 
                              src={COMPANY_LOGO.imageUrl} 
                              alt={COMPANY_INFO.name} 
                              className="h-10 w-auto object-contain"
                              onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }}
                            />
                        ) : null}
                        
                        {/* Fallback Letter Logic for Footer (CSS controlled via display none if image works) */}
                        <div className="w-10 h-10 bg-[#7D1D26] flex items-center justify-center text-white font-serif font-bold text-xl" style={{ display: COMPANY_LOGO.useImage ? 'none' : 'flex' }}>
                            {COMPANY_LOGO.placeholderLetter}
                        </div>

                        <div className="flex flex-col">
                           <span className="font-bold tracking-[0.2em] text-xl">{COMPANY_INFO.shortName}</span>
                           <span className="text-[0.6rem] tracking-[0.4em] uppercase text-gray-400">{COMPANY_INFO.subtitle}</span>
                        </div>
                    </div>
                    <p className="text-gray-400 font-light leading-relaxed max-w-sm mb-8">
                        Redefiniendo el estándar de vida en Mendoza desde hace 40 años. 
                        Comprometidos con la excelencia arquitectónica y la solidez financiera.
                    </p>
                    <div className="flex space-x-4">
                        <a href={COMPANY_INFO.social.instagram} className="w-10 h-10 border border-white/20 flex items-center justify-center rounded-full hover:border-[#C6A87C] hover:text-[#C6A87C] transition-all"><Instagram size={18}/></a>
                        <a href={COMPANY_INFO.social.facebook} className="w-10 h-10 border border-white/20 flex items-center justify-center rounded-full hover:border-[#C6A87C] hover:text-[#C6A87C] transition-all"><Facebook size={18}/></a>
                        <a href={`mailto:${COMPANY_INFO.email}`} className="w-10 h-10 border border-white/20 flex items-center justify-center rounded-full hover:border-[#C6A87C] hover:text-[#C6A87C] transition-all"><Mail size={18}/></a>
                    </div>
                </div>
                
                <div>
                    <h4 className="text-[#C6A87C] text-xs font-bold uppercase tracking-widest mb-8">Oficinas</h4>
                    <ul className="space-y-4 text-gray-400 font-light text-sm">
                        <li className="flex items-start"><MapPin size={16} className="mr-3 text-[#7D1D26] mt-1" /> {COMPANY_INFO.address}</li>
                        <li className="flex items-center"><Clock size={16} className="mr-3 text-[#7D1D26]" /> {COMPANY_INFO.schedule}</li>
                    </ul>
                </div>
                
                <div>
                    <h4 className="text-[#C6A87C] text-xs font-bold uppercase tracking-widest mb-8">Contacto</h4>
                    <ul className="space-y-4 text-gray-400 font-light text-sm">
                        <li className="flex items-center"><Phone size={16} className="mr-3 text-[#7D1D26]" /> +{COMPANY_INFO.whatsappNumber}</li>
                        <li className="flex items-center"><Mail size={16} className="mr-3 text-[#7D1D26]" /> {COMPANY_INFO.email}</li>
                        <li className="mt-6">
                            <a href="#" className="text-white border-b border-[#7D1D26] pb-1 hover:text-[#C6A87C] transition-colors">Trabajá con nosotros</a>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest">
                <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Todos los derechos reservados.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                    <a href="#" className="hover:text-white transition-colors">Términos</a>
                </div>
            </div>
        </div>
    </footer>
);

// --- MAIN APP ---
export default function App() {
  const [view, setView] = useState('home'); 
  const [activeProject, setActiveProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (target) => {
    if (target === 'projects') {
        setView('home');
        setTimeout(() => {
            document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else if (target === 'stats') {
        setView('home');
        setTimeout(() => {
            document.getElementById('stats-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else if (target === 'contact') {
        setView('home');
        setTimeout(() => {
            document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setView('home');
      setActiveProject(null);
    }
  };

  // Función especial para volver desde el detalle
  const handleBackToProjects = () => {
    setView('home');
    setTimeout(() => {
        document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleProjectClick = (project) => {
    setActiveProject(project);
    setView('project-detail');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F5F0EB] selection:bg-[#7D1D26] selection:text-white">
      <style>{styles}</style>
      
      <Navbar 
        onNavigate={handleNavigate} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen}
        scrolled={scrolled || view === 'project-detail'}
      />

      {view === 'home' && (
        <>
          <Hero onNavigate={handleNavigate} />
          
          {/* Projects Portfolio */}
          <section id="projects-section" className="py-32 w-full">
            <div className="max-w-[95%] mx-auto px-4 mb-16">
                 <SectionHeading subtitle="Portfolio Exclusivo" title="Nuestros Desarrollos" />
            </div>
            
            <div className="max-w-[95%] mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROJECTS_DATA.map((project, idx) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    index={idx}
                    onClick={handleProjectClick} 
                  />
                ))}
              </div>
            </div>
          </section>

          <StatsSection />

          <section id="contact-section">
            <ContactSection />
          </section>
        </>
      )}

      {view === 'project-detail' && activeProject && (
        <ProjectDetail 
          project={activeProject} 
          onBack={handleBackToProjects} // Usamos la nueva función aquí
        />
      )}

      <Footer />
    </div>
  );
}
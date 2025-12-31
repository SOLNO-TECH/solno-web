"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Icon } from "@iconify/react"
import { useState, useEffect } from "react"
import Image from "next/image"

const features = [
  {
    title: "Desarrollo Web & Plataformas",
    icon: "mdi:web",
    desc: "Creamos sitios web y plataformas modernas que convierten visitantes en clientes.",
    points: [
      "Páginas web profesionales",
      "Landing pages de venta",
      "Sistemas web a medida",
      "Paneles administrativos",
      "Webs empresariales y corporativas"
    ],
    gradient: "bg-[#196e8b]"
  },
  {
    title: "Software & Sistemas a Medida",
    icon: "mdi:code-tags",
    desc: "Desarrollamos software que se adapta a tu negocio, no al revés.",
    points: [
      "Sistemas internos (ERP, CRM, dashboards)",
      "Automatización de procesos",
      "Plataformas empresariales",
      "Aplicaciones web personalizadas",
      "Integraciones entre sistemas"
    ],
    gradient: "bg-[#196e8b]"
  },
  {
    title: "Seguridad & Infraestructura",
    icon: "mdi:shield-lock",
    desc: "Protegemos tu información y preparamos tu infraestructura para crecer.",
    points: [
      "Servidores y hosting",
      "Configuración de VPS",
      "Seguridad básica y monitoreo",
      "Correos empresariales",
      "Protección y respaldo de información"
    ],
    gradient: "bg-[#196e8b]"
  },
  {
    title: "Automatización & Soluciones Digitales",
    icon: "mdi:robot",
    desc: "Automatizamos tareas para que tu negocio gane tiempo y eficiencia.",
    points: [
      "Chatbots para web y WhatsApp",
      "Automatización de atención",
      "Integración de IA",
      "Sistemas inteligentes",
      "Optimización de procesos digitales"
    ],
    gradient: "bg-[#196e8b]"
  },
]

const testimonials = [
  {
    name: "María González",
    role: "Directora Académica",
    company: "Bonjour Vallarta",
    text: "El sitio web que SOLNO desarrolló para nuestra escuela de idiomas ha sido fundamental. Ahora nuestros estudiantes pueden inscribirse en línea fácilmente y tenemos un mejor control de nuestras clases. La plataforma es intuitiva y moderna.",
    rating: 5,
    avatar: "mdi:account-circle",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    name: "Lic. Fernando Ramírez",
    role: "Socio Fundador",
    company: "Gestorías Jurídicas",
    text: "Nuestro sitio web corporativo desarrollado por SOLNO nos ha posicionado como uno de los mejores despachos en Jalisco y Nayarit. El diseño profesional y la funcionalidad han aumentado significativamente nuestras consultas en línea.",
    rating: 5,
    avatar: "mdi:account-circle",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    name: "Chef Roberto Mendoza",
    role: "Propietario",
    company: "Restaurante La Terraza",
    text: "Contratamos a SOLNO para crear nuestro sitio web y sistema de reservas. Ahora nuestros clientes pueden ver el menú, hacer reservaciones y pedir para llevar desde la web. Ha mejorado mucho nuestro servicio al cliente.",
    rating: 5,
    avatar: "mdi:account-circle",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    name: "David Chen",
    role: "Administrador de Comunidad",
    company: "Tales from the age of man",
    text: "El bot de Discord que SOLNO creó para nuestra comunidad ha transformado la experiencia de nuestros miembros. Las funcionalidades personalizadas y la gestión automática del servidor han hecho todo mucho más organizado y divertido.",
    rating: 5,
    avatar: "mdi:account-circle",
    gradient: "from-orange-500 to-red-500"
  },
  {
    name: "Patricia López",
    role: "Gerente General",
    company: "Hotel Boutique Nayarit",
    text: "SOLNO desarrolló nuestro sistema de reservas en línea y panel de administración. Ahora gestionamos todas nuestras reservaciones de manera eficiente y nuestros huéspedes pueden reservar directamente desde la web. Excelente trabajo.",
    rating: 5,
    avatar: "mdi:account-circle",
    gradient: "from-indigo-500 to-blue-500"
  }
]

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [showWelcomePopup, setShowWelcomePopup] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{text: string, sender: 'bot' | 'user', time: string}>>([])
  const [inputMessage, setInputMessage] = useState("")
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)
  const [slidesToShow, setSlidesToShow] = useState(3)
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0)
  const [needsHumanAssistance, setNeedsHumanAssistance] = useState(false)
  const [unresolvedCount, setUnresolvedCount] = useState(0)
  const [notificationSent, setNotificationSent] = useState(false)

  const projects = [
    {
      title: "Bonjour Vallarta",
      category: "Sitio Web",
      desc: "Plataforma web para escuela de idiomas ofreciendo clases de inglés y francés para niños, jóvenes y adultos.",
      tech: ["Next.js", "React", "TypeScript"],
      icon: "mdi:school",
      location: "Vallarta, México",
      logo: "/bonjour.jpg"
    },
    {
      title: "Gestorías",
      category: "Desarrollo Web",
      desc: "Sitio web corporativo para despacho jurídico y gestión empresarial posicionado entre los mejores de Jalisco y Nayarit.",
      tech: ["React", "Node.js", "PostgreSQL"],
      icon: "mdi:gavel",
      location: "Jalisco & Nayarit, México",
      logo: "/gestorias.jpg"
    },
    {
      title: "Tales from the age of man",
      category: "Bot de Discord",
      desc: "Creación de un bot para Discord para la comunidad, con funcionalidades personalizadas y gestión de servidor.",
      tech: ["Node.js", "Discord.js", "JavaScript"],
      icon: "mdi:robot",
      location: "Comunidad Discord",
      logo: "/tales.png"
    }
  ]

  // Detectar número de slides a mostrar según el tamaño de pantalla
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1) // Móvil: 1 slide
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2) // Tablet: 2 slides
      } else {
        setSlidesToShow(3) // Desktop: 3 slides
      }
    }

    updateSlidesToShow()
    window.addEventListener('resize', updateSlidesToShow)
    return () => window.removeEventListener('resize', updateSlidesToShow)
  }, [])

  // Auto-slide effect
  useEffect(() => {
    const maxIndex = Math.max(0, projects.length - slidesToShow)
    if (maxIndex === 0) return

    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % (maxIndex + 1))
    }, 5000) // Cambia cada 5 segundos

    return () => clearInterval(interval)
  }, [projects.length, slidesToShow])

  // Auto-rotación de testimonios
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      )
    }, 6000) // Cambia cada 6 segundos

    return () => clearInterval(interval)
  }, [testimonials.length])
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Cloudflare Turnstile callbacks
  useEffect(() => {
    // @ts-ignore
    window.onTurnstileSuccess = (token: string) => {
      setTurnstileToken(token)
    }
    
    // @ts-ignore
    window.onTurnstileError = () => {
      setTurnstileToken(null)
    }
    
    // @ts-ignore
    window.onTurnstileExpired = () => {
      setTurnstileToken(null)
    }

    return () => {
      // @ts-ignore
      delete window.onTurnstileSuccess
      // @ts-ignore
      delete window.onTurnstileError
      // @ts-ignore
      delete window.onTurnstileExpired
    }
  }, [])

  // Mostrar popup de bienvenida después de 2 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomePopup(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Agregar mensaje de bienvenida cuando se abre el chatbot
  useEffect(() => {
    if (chatbotOpen && messages.length === 0) {
      const welcomeMessages = [
        {
          text: "¡Hola! 👋 Bienvenido a SOLNO. Soy tu asesor virtual y estoy aquí para ayudarte.",
          sender: 'bot' as const,
          time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
        },
        {
          text: "Puedo ayudarte a conocer nuestros servicios, resolver dudas sobre nuestros proyectos o conectarte con nuestro equipo.",
          sender: 'bot' as const,
          time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
        }
      ]
      setMessages(welcomeMessages)
    }
  }, [chatbotOpen])

  // Función para enviar notificación al asesor por WhatsApp
  const notifyAdvisor = (userMessage: string, conversationSummary: string) => {
    if (notificationSent) return // Evitar múltiples notificaciones
    
    const advisorPhone = "523222153935" // Número del asesor
    const timestamp = new Date().toLocaleString('es-MX')
    const message = `🚨 *NUEVO TICKET - Chatbot SOLNO*

*Fecha/Hora:* ${timestamp}

*Mensaje del usuario:*
"${userMessage}"

*Resumen de conversación:*
${conversationSummary}

*Acción requerida:* El chatbot no pudo resolver esta consulta. Se necesita atención de un asesor humano.

*Responder aquí:* https://wa.me/523222153935`

    // Abrir WhatsApp con el mensaje prellenado
    const whatsappUrl = `https://wa.me/${advisorPhone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    
    setNotificationSent(true)
  }

  const getBotResponse = (message: string, conversationHistory: Array<{text: string, sender: 'bot' | 'user'}>): {text: string, needsEscalation: boolean, isDefaultResponse: boolean} => {
    const lowerText = message.toLowerCase().trim()
    const lastBotMessage = conversationHistory.filter(m => m.sender === 'bot').pop()?.text.toLowerCase() || ""
    
    // Detectar frustración o solicitud explícita de humano
    const frustrationPatterns = [
      /(no entiendo|no me ayudas|no sirves|no puedes|no sabes|hablar con|persona real|humano|asesor|representante|operador|atenderme|atender|ayuda real)/,
      /(estoy frustrado|estoy molesto|esto no funciona|no funciona|no me ayuda|inútil|no sirve para nada)/
    ]
    
    const needsHuman = frustrationPatterns.some(pattern => pattern.test(lowerText))
    
    // Si detecta frustración o solicitud de humano, escalar inmediatamente
    if (needsHuman) {
      return {
        text: "Entiendo que necesitas hablar con un asesor humano. Te voy a conectar con nuestro equipo ahora mismo. 🚀\n\nUn asesor se pondrá en contacto contigo en breve por WhatsApp.",
        needsEscalation: true,
        isDefaultResponse: false
      }
    }
    
    // Detectar intención de saludo
    if (lowerText.match(/^(hola|hi|hey|buenos días|buenas tardes|buenas noches|saludos)/)) {
      return { text: "¡Hola! 👋 Me alegra saludarte. ¿En qué puedo ayudarte hoy? Puedo asistirte con información sobre nuestros servicios, precios, proyectos o cualquier duda que tengas.", needsEscalation: false, isDefaultResponse: false }
    }
    
    // Detectar intención de despedida
    if (lowerText.match(/(gracias|adios|hasta luego|nos vemos|bye|chao)/)) {
      return { text: "¡Fue un placer ayudarte! 😊 Si tienes más preguntas, no dudes en escribirme. Recuerda que puedes contactarnos directamente por WhatsApp al 322 215 39 35. ¡Que tengas un excelente día!", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Servicios
    if (lowerText.match(/(servicio|servicios|que ofrecen|que hacen|que venden)/)) {
      return { text: "Ofrecemos 4 servicios principales:\n\n💻 **Desarrollo de Software**: Sistemas a medida que optimizan procesos\n📊 **Plataformas Empresariales**: ERPs y CRMs personalizados\n📱 **Aplicaciones Móviles**: Apps iOS y Android\n☁️ **Infraestructura & Hosting**: Soluciones cloud seguras\n\n¿Cuál te interesa más? Puedo darte detalles específicos.", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Desarrollo de Software
    if (lowerText.match(/(desarrollo|software|sistema|aplicación web|plataforma web)/)) {
      return { text: "Nuestro servicio de **Desarrollo de Software** incluye:\n\n✅ Sistemas web y desktop personalizados\n✅ Automatización de procesos\n✅ Arquitectura escalable y moderna\n✅ Integración con sistemas existentes\n✅ Soporte y mantenimiento continuo\n\n¿Tienes algún proceso específico que quieras automatizar o mejorar?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Apps Móviles
    if (lowerText.match(/(app|aplicación móvil|móvil|ios|android|celular)/)) {
      return { text: "Desarrollamos **Aplicaciones Móviles** para iOS y Android:\n\n📱 UI/UX premium y moderna\n⚡ Alto rendimiento y velocidad\n🔄 Sincronización en tiempo real\n🔒 Seguridad de datos\n📈 Escalabilidad garantizada\n\n¿Tienes una idea de app en mente? ¿Para qué tipo de negocio sería?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Precios y costos
    if (lowerText.match(/(precio|precios|costo|costos|cuanto|tarifa|presupuesto|cotización)/)) {
      return { text: "Entiendo tu interés en conocer nuestros precios 💰\n\nLos costos varían según:\n• Complejidad del proyecto\n• Tiempo de desarrollo\n• Tecnologías requeridas\n• Alcance y funcionalidades\n\n**Lo mejor es agendar una consulta gratuita** donde analizamos tus necesidades específicas y te damos una cotización personalizada sin compromiso.\n\n¿Te gustaría que te conecte con nuestro equipo de ventas ahora mismo?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Tiempo de desarrollo
    if (lowerText.match(/(tiempo|duración|cuanto tarda|cuando|plazo|entrega|fecha)/)) {
      return { text: "El tiempo de desarrollo depende del proyecto:\n\n⏱️ **Apps simples**: 2-3 meses\n⏱️ **Sistemas medianos**: 3-6 meses\n⏱️ **Plataformas complejas**: 6-12 meses\n\nTrabajamos con metodologías ágiles, entregando funcionalidades incrementales. ¿Qué tipo de proyecto tienes en mente?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Experiencia y casos de éxito
    if (lowerText.match(/(experiencia|años|clientes|proyectos|casos|éxito|portafolio|ejemplos)/)) {
      return { text: "Con más de **5 años de experiencia** y **50+ proyectos exitosos**, hemos ayudado a empresas de todos los tamaños:\n\n✅ Startups que necesitan escalar\n✅ Empresas medianas digitalizando procesos\n✅ Grandes corporativos optimizando operaciones\n\nTenemos casos de éxito en retail, manufactura, servicios y más. ¿En qué industria está tu negocio?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // SOPORTE - Problemas técnicos
    if (lowerText.match(/(problema|error|no funciona|falla|bug|issue|soporte técnico|ayuda técnica)/)) {
      return { text: "Lamento escuchar que tienes un problema técnico 🔧\n\nPara darte la mejor asistencia:\n\n1️⃣ ¿Eres cliente actual de SOLNO?\n2️⃣ ¿Puedes describir el problema con más detalle?\n3️⃣ ¿En qué plataforma/sistema ocurre?\n\nNuestro equipo de soporte está disponible. Puedo conectarte directamente con ellos por WhatsApp: 322 215 39 35", needsEscalation: false, isDefaultResponse: false }
    }
    
    // SOPORTE - Preguntas sobre funcionalidades
    if (lowerText.match(/(como|como funciona|cómo|funcionalidad|característica|feature|puede hacer)/)) {
      return { text: "Te explico cómo funciona:\n\n🔍 Primero analizamos tus necesidades específicas\n📋 Creamos una propuesta detallada con alcance y tiempos\n💻 Desarrollamos la solución con metodología ágile\n✅ Hacemos pruebas exhaustivas\n🚀 Entregamos y brindamos soporte continuo\n\n¿Hay alguna funcionalidad específica que te interese conocer más a fondo?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Cierre de venta
    if (lowerText.match(/(quiero|necesito|me interesa|contratar|empezar|iniciar|comenzar|agendar|reunión|llamada)/)) {
      return { text: "¡Excelente! Me alegra que quieras trabajar con nosotros 🎉\n\nPara comenzar, te recomiendo:\n\n1️⃣ **Agendar una consulta gratuita** (30 min)\n2️⃣ Compartir detalles de tu proyecto\n3️⃣ Recibir propuesta personalizada\n\n¿Prefieres contactarnos por:\n📱 WhatsApp: 322 215 39 35\n📧 Email: techsolno@gmail.com\n📝 Formulario en nuestra web\n\n¿Cuál prefieres?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Tecnologías
    if (lowerText.match(/(tecnología|tecnologías|stack|herramientas|lenguaje|framework|react|node|python)/)) {
      return { text: "Trabajamos con las **tecnologías más modernas y confiables**:\n\n**Frontend**: React, Next.js, Vue.js, Angular\n**Backend**: Node.js, Python, Laravel, Java\n**Mobile**: React Native, Flutter, Swift, Kotlin\n**Bases de datos**: PostgreSQL, MySQL, MongoDB\n**Cloud**: AWS, Azure, Google Cloud\n\n¿Hay alguna tecnología específica que necesites para tu proyecto?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Beneficios y ROI
    if (lowerText.match(/(beneficio|ventaja|roi|retorno|ahorro|eficiencia|productividad|mejora)/)) {
      return { text: "Nuestras soluciones generan **beneficios tangibles**:\n\n💰 **Reducción de costos** operativos hasta 40%\n⚡ **Aumento de productividad** del equipo\n📈 **Escalabilidad** para crecer sin límites\n🔒 **Seguridad** de datos empresariales\n⏱️ **Automatización** de procesos repetitivos\n\n¿Qué proceso de tu negocio te gustaría optimizar primero?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // SOPORTE - Ubicación y contacto
    if (lowerText.match(/(ubicación|donde|dirección|oficina|localización|contacto|teléfono|email|correo)/)) {
      return { text: "📍 **Ubicación**: Nuevo Nayarit, México\n📱 **Teléfono**: 322 215 39 35\n📧 **Email**: techsolno@gmail.com\n\nTrabajamos con clientes en toda Latinoamérica de forma remota. ¿Te gustaría agendar una videollamada para conocernos mejor?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // VENTAS - Comparación con competencia
    if (lowerText.match(/(diferencia|mejor|ventaja|por que|por qué|porque|competencia|otras empresas)/)) {
      return { text: "Lo que nos diferencia:\n\n✨ **Experiencia probada**: 5+ años, 50+ proyectos\n🎯 **Enfoque personalizado**: Cada solución es única\n⚡ **Metodología ágil**: Entregas rápidas e incrementales\n🔧 **Soporte continuo**: No te dejamos solo después del lanzamiento\n💰 **Precios competitivos**: Máximo valor por tu inversión\n\n¿Qué es lo más importante para ti al elegir un proveedor tecnológico?", needsEscalation: false, isDefaultResponse: false }
    }
    
    // Respuesta contextual basada en última respuesta del bot
    if (lastBotMessage.includes('servicio') || lastBotMessage.includes('servicios')) {
      if (lowerText.match(/(software|desarrollo|sistema)/)) {
        return { text: "Perfecto, te explico más sobre **Desarrollo de Software**:\n\nDesarrollamos sistemas personalizados que se adaptan 100% a tus procesos. No usamos plantillas genéricas.\n\n**Beneficios clave**:\n• Automatización de tareas repetitivas\n• Integración con tus sistemas actuales\n• Escalabilidad para crecer\n• Reportes y analytics en tiempo real\n\n¿Qué proceso de tu negocio te gustaría automatizar?", needsEscalation: false, isDefaultResponse: false }
      }
    }
    
    // Respuesta por defecto inteligente
    return { text: "Entiendo tu pregunta. Para darte la respuesta más precisa y útil, déjame ayudarte:\n\n🤔 ¿Te refieres a:\n• Información sobre nuestros servicios\n• Precios y cotizaciones\n• Casos de éxito y proyectos\n• Soporte técnico\n• Tecnologías que usamos\n\nO si prefieres, puedo conectarte directamente con nuestro equipo de expertos. ¿Qué prefieres?", needsEscalation: false, isDefaultResponse: true }
  }

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputMessage
    if (!messageText.trim()) return

    // Agregar mensaje del usuario
    const userMessage = {
      text: messageText,
      sender: 'user' as const,
      time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
    }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInputMessage("")

    // Simular respuesta del bot después de un delay
    setTimeout(() => {
      const response = getBotResponse(messageText, messages)
      
      // Si es respuesta por defecto, incrementar contador
      if (response.isDefaultResponse) {
        const newCount = unresolvedCount + 1
        setUnresolvedCount(newCount)
        
        // Si hay 2 o más respuestas por defecto consecutivas, escalar
        if (newCount >= 2) {
          setNeedsHumanAssistance(true)
          
          // Crear resumen de la conversación
          const conversationSummary = updatedMessages
            .slice(-5) // Últimos 5 mensajes
            .map(m => `${m.sender === 'user' ? '👤 Usuario' : '🤖 Bot'}: ${m.text}`)
            .join('\n\n')
          
          // Enviar notificación al asesor
          notifyAdvisor(messageText, conversationSummary)
          
          // Agregar mensaje de escalación
          const escalationMessage = {
            text: "🔔 He detectado que necesitas atención personalizada. Un asesor humano ha sido notificado y se pondrá en contacto contigo pronto por WhatsApp.\n\nMientras tanto, puedes contactarnos directamente:\n📱 WhatsApp: 322 215 39 35\n📧 Email: techsolno@gmail.com",
            sender: 'bot' as const,
            time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
          }
          setMessages(prev => [...prev, { text: response.text, sender: 'bot' as const, time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) }, escalationMessage])
          return
        }
      } else {
        // Si la respuesta es útil, resetear contador
        setUnresolvedCount(0)
      }
      
      // Si necesita escalación inmediata (frustración detectada)
      if (response.needsEscalation) {
        setNeedsHumanAssistance(true)
        
        // Crear resumen de la conversación
        const conversationSummary = updatedMessages
          .slice(-5) // Últimos 5 mensajes
          .map(m => `${m.sender === 'user' ? '👤 Usuario' : '🤖 Bot'}: ${m.text}`)
          .join('\n\n')
        
        // Enviar notificación al asesor
        notifyAdvisor(messageText, conversationSummary)
        
        // Agregar mensaje de escalación después de la respuesta
        setTimeout(() => {
          const escalationMessage = {
            text: "🔔 He notificado a nuestro equipo de asesores. Un representante se pondrá en contacto contigo en breve por WhatsApp.\n\nTambién puedes contactarnos directamente:\n📱 WhatsApp: 322 215 39 35",
            sender: 'bot' as const,
            time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
          }
          setMessages(prev => [...prev, escalationMessage])
        }, 1500)
      }
      
      const botMessage = {
        text: response.text,
        sender: 'bot' as const,
        time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botMessage])
    }, 1200)
  }

  const quickActions = [
    { text: "Ver servicios", action: () => { window.location.href = "#servicios"; setChatbotOpen(false) } },
    { text: "Ver portafolio", action: () => { window.location.href = "#portafolio"; setChatbotOpen(false) } },
    { text: "Contactar ahora", action: () => { window.open("https://wa.me/523222153935", "_blank"); setChatbotOpen(false) } }
  ]

  return (
    <main className="bg-white text-gray-900 overflow-hidden relative">
      {/* Structured Data (JSON-LD) para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "SOLNO - Soluciones Ahora",
            "alternateName": "SOLNO",
            "url": "https://solno.com.mx",
            "logo": "https://solno.com.mx/logo.png",
            "description": "Desarrollo de software a medida, aplicaciones web, sistemas empresariales y soluciones tecnológicas en México",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nuevo Nayarit",
              "addressRegion": "Nayarit",
              "addressCountry": "MX"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+52-322-215-3935",
              "contactType": "customer service",
              "areaServed": "MX",
              "availableLanguage": ["Spanish"]
            },
            "sameAs": [
              "https://www.linkedin.com/in/solno-tech-9834713a2",
              "https://www.instagram.com/techsolno/",
              "https://www.facebook.com/profile.php?id=61574959247907",
              "https://www.youtube.com/@SOLNOSolucionesTecnol%C3%B3gicas"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "reviewCount": "10"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SOLNO - Soluciones Ahora",
            "image": "https://solno.com.mx/logo.png",
            "description": "Desarrollo de software a medida, aplicaciones web y sistemas empresariales en Nuevo Nayarit, México",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nuevo Nayarit",
              "addressRegion": "Nayarit",
              "addressCountry": "MX"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "20.7669",
              "longitude": "-105.3333"
            },
            "url": "https://solno.com.mx",
            "telephone": "+52-322-215-3935",
            "priceRange": "$$",
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
              ],
              "opens": "09:00",
              "closes": "18:00"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "SOLNO - Soluciones Ahora",
            "url": "https://solno.com.mx",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://solno.com.mx/?s={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Desarrollo de Software",
            "provider": {
              "@type": "Organization",
              "name": "SOLNO - Soluciones Ahora"
            },
            "areaServed": {
              "@type": "Country",
              "name": "México"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Servicios de SOLNO",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Desarrollo Web & Plataformas",
                    "description": "Creamos sitios web y plataformas modernas que convierten visitantes en clientes"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Software & Sistemas a Medida",
                    "description": "Desarrollamos software que se adapta a tu negocio, no al revés"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Seguridad & Infraestructura",
                    "description": "Protegemos tu información y preparamos tu infraestructura para crecer"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Automatización & Soluciones Digitales",
                    "description": "Automatizamos tareas para que tu negocio gane tiempo y eficiencia"
                  }
                }
              ]
            }
          })
        }}
      />

      {/* NAVBAR */}
      <nav className={`fixed top-0 inset-x-0 z-50 bg-gray-900 border-b border-gray-800 transition-all duration-300 ${scrolled ? "shadow-md" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Image 
                src="/logo.png" 
                alt="SOLNO - Desarrollo de Software y Soluciones Tecnológicas en México" 
                width={240} 
                height={80} 
                className="h-12 sm:h-16 w-auto"
                priority
                title="SOLNO - Soluciones Tecnológicas"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-6">
              <a href="#quienes-somos" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Quiénes somos
              </a>
              <a href="#servicios" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Servicios
              </a>
              <a href="#portafolio" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Portafolio
              </a>
              <a href="#trabajos" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Trabajos
              </a>
              <a href="#acerca-de" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Contacto
              </a>
              <button
                onClick={() => {}}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
              </button>
              <button
                onClick={() => window.open("https://wa.me/523222153935", "_blank")}
                className="px-5 py-2 rounded-lg bg-[#196e8b] text-white font-semibold text-sm hover:bg-[#1a7fa0] transition-colors flex items-center gap-2"
              >
                <Icon icon="mdi:whatsapp" className="text-lg" />
                <span>Contactar</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={() => window.open("https://wa.me/523222153935", "_blank")}
                className="px-3 py-2 rounded-lg bg-[#196e8b] text-white font-semibold text-xs hover:bg-[#1a7fa0] transition-colors flex items-center gap-1"
              >
                <Icon icon="mdi:whatsapp" className="text-base" />
                <span className="hidden sm:inline">Contactar</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-300 hover:text-white transition-colors"
              >
                <Icon icon={mobileMenuOpen ? "mdi:close" : "mdi:menu"} className="text-2xl" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-800 bg-gray-900"
            >
              <div className="px-4 py-4 space-y-3">
                <a
                  href="#quienes-somos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Quiénes somos
                </a>
                <a
                  href="#servicios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Servicios
                </a>
                <a
                  href="#portafolio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Portafolio
                </a>
                <a
                  href="#trabajos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Trabajos
                </a>
                <a
                  href="#acerca-de"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Contacto
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    // Aquí puedes agregar la lógica de inicio de sesión
                  }}
                  className="block w-full text-left text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                >
                  Iniciar sesión
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* HERO PROFESIONAL */}
      <section className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 overflow-hidden bg-white">
        
        {/* Fondo minimalista y profesional */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradiente sutil */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white to-gray-50/30" />
          
          {/* Línea decorativa sutil */}
          <div className="absolute top-1/4 right-0 w-px h-96 bg-gradient-to-b from-transparent via-[#196e8b]/10 to-transparent" />
          <div className="absolute bottom-1/4 left-0 w-px h-96 bg-gradient-to-t from-transparent via-[#196e8b]/10 to-transparent" />
        </div>

        {/* Contenedor principal */}
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Columna izquierda - Contenido principal */}
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#196e8b]/10 border border-[#196e8b]/20"
              >
                <div className="w-2 h-2 rounded-full bg-[#196e8b] animate-pulse" />
                <span className="text-sm font-medium text-[#196e8b]">Soluciones tecnológicas empresariales</span>
              </motion.div>

              {/* Título principal */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-gray-900"
              >
                <span className="block">Construimos el</span>
                <span className="block text-[#196e8b] mt-2">futuro digital</span>
                <span className="block mt-2">de tu empresa</span>
              </motion.h1>

              {/* Descripción */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-3xl font-light"
              >
                Desarrollamos software empresarial, plataformas cloud y aplicaciones móviles que impulsan el crecimiento de tu negocio.
              </motion.p>

              {/* Botones CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row gap-4 pt-6"
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open("https://wa.me/523222153935", "_blank")}
                  className="px-8 py-4 rounded-lg bg-[#196e8b] text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Icon icon="mdi:whatsapp" className="text-xl" />
                  <span>Contactar ahora</span>
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="#servicios"
                  className="px-8 py-4 rounded-lg border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-[#196e8b] transition-all duration-300 text-base sm:text-lg text-center font-semibold"
                >
                  Ver servicios
                </motion.a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-8 pt-12 border-t border-gray-200"
              >
                {[
                  { n: "10+", l: "Proyectos" },
                  { n: "10+", l: "Clientes" },
                  { n: "1+", l: "Años" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl sm:text-5xl font-bold text-[#196e8b]">
                      {s.n}
                    </div>
                    <div className="text-sm sm:text-base text-gray-600 mt-2 font-medium">{s.l}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            </div>

            {/* Columna derecha - Elemento visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex items-center justify-center relative"
            >
              <div className="relative w-full max-w-md">
                {/* Tarjetas flotantes decorativas */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 left-0 w-64 h-80 bg-gradient-to-br from-[#196e8b]/10 to-[#1a7fa0]/5 rounded-2xl border border-[#196e8b]/20 backdrop-blur-sm shadow-xl"
                />
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute top-12 right-0 w-64 h-80 bg-gradient-to-br from-[#1a7fa0]/10 to-[#196e8b]/5 rounded-2xl border border-[#196e8b]/20 backdrop-blur-sm shadow-xl"
                />
                
                {/* Contenedor central con iconos */}
                <div className="relative z-10 bg-white/80 backdrop-blur-md rounded-3xl p-8 border-2 border-[#196e8b]/20 shadow-2xl">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { icon: "mdi:code-tags", gradient: "from-[#196e8b] to-[#1a7fa0]" },
                      { icon: "mdi:cloud", gradient: "from-[#1a7fa0] to-[#196e8b]" },
                      { icon: "mdi:cellphone", gradient: "from-[#196e8b] to-[#1a7fa0]" },
                      { icon: "mdi:database", gradient: "from-[#1a7fa0] to-[#196e8b]" },
                      { icon: "mdi:shield-check", gradient: "from-[#196e8b] to-[#1a7fa0]" },
                      { icon: "mdi:rocket-launch", gradient: "from-[#1a7fa0] to-[#196e8b]" },
                    ].map((item, i) => {
                      const gradientClass = item.gradient === "from-[#196e8b] to-[#1a7fa0]" 
                        ? "bg-gradient-to-br from-[#196e8b] to-[#1a7fa0]"
                        : "bg-gradient-to-br from-[#1a7fa0] to-[#196e8b]"
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`w-16 h-16 rounded-xl ${gradientClass} flex items-center justify-center shadow-lg`}
                        >
                          <Icon icon={item.icon} className="text-2xl text-white" />
                        </motion.div>
                      )
                    })}
                  </div>
                  
                  {/* Líneas decorativas */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#196e8b]/20 rounded-full" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-[#196e8b]/20 rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* QUIÉNES SOMOS */}
      <section id="quienes-somos" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Columna izquierda - Contenido */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Quiénes somos
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-gray-900 mb-6">
              Transformamos ideas en soluciones tecnológicas
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              En SOLNO somos especialistas en desarrollo de software empresarial. 
              Nos enfocamos en crear plataformas, sistemas y aplicaciones que impulsen 
              el crecimiento de tu negocio con tecnología de vanguardia.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Con más de 5 años de experiencia, hemos ayudado a empresas de todos los 
              tamaños a digitalizar sus procesos y alcanzar sus objetivos de negocio 
              mediante soluciones tecnológicas personalizadas.
            </p>

            {/* Valores o características */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4 pt-6"
            >
              {[
                { icon: "mdi:shield-check", text: "Confiable" },
                { icon: "mdi:rocket-launch", text: "Innovador" },
                { icon: "mdi:account-group", text: "Experiencia" },
                { icon: "mdi:clock-fast", text: "Rápido" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#196e8b]/10 border border-[#196e8b]/20 flex items-center justify-center">
                    <Icon icon={item.icon} className="text-[#196e8b] text-xl" />
                  </div>
                  <span className="text-gray-700 font-medium">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Columna derecha - Elementos visuales */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            {/* Tarjetas apiladas */}
            <div className="space-y-6">
              {/* Tarjeta 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#196e8b] flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:code-braces" className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-semibold text-lg mb-2">Desarrollo a medida</h3>
                    <p className="text-gray-600 text-sm">
                      Creamos soluciones personalizadas que se adaptan perfectamente a las necesidades de tu empresa.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Tarjeta 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#196e8b] flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:chart-line" className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-semibold text-lg mb-2">Escalabilidad</h3>
                    <p className="text-gray-600 text-sm">
                      Nuestras soluciones están diseñadas para crecer junto con tu negocio.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Tarjeta 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#196e8b] flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:headset" className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-semibold text-lg mb-2">Soporte continuo</h3>
                    <p className="text-gray-600 text-sm">
                      Acompañamos tu proyecto desde el inicio hasta el mantenimiento continuo.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section id="como-trabajamos" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
          <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
            Cómo trabajamos
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            Nuestro proceso
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un proceso estructurado que garantiza resultados exitosos
          </p>
        </div>

        {/* Pasos del proceso */}
        <div className="relative z-10">
          <div className="grid md:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                step: "01",
                title: "Consulta inicial",
                desc: "Analizamos tus necesidades y objetivos para entender el alcance del proyecto.",
                icon: "mdi:chat-outline"
              },
              {
                step: "02",
                title: "Propuesta",
                desc: "Creamos una propuesta detallada con tiempos, costos y metodología de trabajo.",
                icon: "mdi:file-document-edit-outline"
              },
              {
                step: "03",
                title: "Desarrollo",
                desc: "Desarrollamos la solución siguiendo las mejores prácticas y estándares de calidad.",
                icon: "mdi:code-tags"
              },
              {
                step: "04",
                title: "Entrega y soporte",
                desc: "Entregamos el proyecto y brindamos soporte continuo para asegurar su éxito.",
                icon: "mdi:rocket-launch"
              }
            ].map((item, i) => (
              <div
                key={i}
                className="relative"
              >
                {/* Línea conectora (solo en desktop) */}
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-[#196e8b]/20 -z-10" style={{ width: 'calc(100% - 3rem)' }} />
                )}
                
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#196e8b] transition-all h-full shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#196e8b] flex items-center justify-center flex-shrink-0">
                      <Icon icon={item.icon} className="text-2xl text-white" />
                    </div>
                    <div className="text-[#196e8b] font-bold text-2xl">{item.step}</div>
                  </div>
                  <h3 className="text-gray-900 font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </motion.div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
          <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
            Servicios
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            Soluciones que ofrecemos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tecnología de clase mundial adaptada a las necesidades de tu negocio
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-[#196e8b] transition-all duration-300 shadow-md hover:shadow-xl relative overflow-hidden"
            >
              {/* Efecto de fondo sutil */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#196e8b]/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-[#196e8b]/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-[#196e8b] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon icon={f.icon} className="text-2xl text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#196e8b] transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed mb-6">
                      {f.desc}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-semibold text-gray-700 mb-3">Qué incluye:</div>
                  <ul className="space-y-2.5">
                    {f.points.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                        <Icon icon="mdi:check-circle" className="text-[#196e8b] text-lg flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        </motion.div>
      </section>

      {/* PORTAFOLIO */}
      <section id="portafolio" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Portafolio
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
              Proyectos destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Algunos de los proyectos que hemos desarrollado para nuestros clientes
            </p>
          </div>

          {/* Slider Container */}
          <div className="relative">
            {/* Slider */}
            <div className="overflow-hidden px-4 sm:px-8 lg:px-12">
              <motion.div
                className="flex gap-4 sm:gap-6 lg:gap-8"
                animate={{
                  x: `-${currentProjectIndex * (100 / slidesToShow)}%`
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut"
                }}
              >
                {projects.map((project, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0"
                    style={{ 
                      width: `calc(${100 / slidesToShow}% - ${(slidesToShow - 1) * (slidesToShow === 1 ? 1 : slidesToShow === 2 ? 1.5 : 2)}rem)` 
                    }}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white border-2 border-gray-200 rounded-2xl p-4 sm:p-6 hover:border-[#196e8b] transition-all shadow-md hover:shadow-xl group relative overflow-hidden h-full"
                    >
                      {/* Efecto de fondo sutil */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#196e8b]/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-[#196e8b]/10 transition-colors" />
                      
                      <div className="relative z-10">
                        {/* Header con icono o logo */}
                        <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#196e8b]/20 transition-colors overflow-hidden">
                            {(project as any).logo ? (
                              <Image 
                                src={(project as any).logo} 
                                alt={`Logo de ${project.title} - Proyecto desarrollado por SOLNO`}
                                width={56}
                                height={56}
                                className="w-full h-full object-contain p-1"
                              />
                            ) : (
                              <Icon icon={project.icon} className="text-xl sm:text-2xl text-[#196e8b]" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-[#196e8b] font-semibold mb-1">{project.category}</div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#196e8b] transition-colors">
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        {/* Descripción */}
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 sm:mb-4">
                          {project.desc}
                        </p>

                        {/* Ubicación */}
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3 sm:mb-4">
                          <Icon icon="mdi:map-marker" className="text-[#196e8b] flex-shrink-0" />
                          <span className="truncate">{project.location}</span>
                        </div>

                        {/* Tecnologías */}
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-gray-100">
                          {project.tech.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2 sm:px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg font-medium group-hover:bg-[#196e8b]/10 group-hover:text-[#196e8b] transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Controles de navegación */}
            {projects.length > slidesToShow && (
              <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                {Array.from({ length: Math.max(1, projects.length - slidesToShow + 1) }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentProjectIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === currentProjectIndex
                        ? "bg-[#196e8b] w-8"
                        : "bg-gray-300 hover:bg-gray-400 w-2"
                    }`}
                    aria-label={`Ir al proyecto ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Botones de navegación */}
            {projects.length > slidesToShow && (
              <>
                <button
                  onClick={() => {
                    const maxIndex = Math.max(0, projects.length - slidesToShow)
                    setCurrentProjectIndex((prev) => (prev - 1 + (maxIndex + 1)) % (maxIndex + 1))
                  }}
                  className="hidden sm:flex absolute left-2 sm:left-4 lg:left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border-2 border-gray-200 hover:border-[#196e8b] shadow-lg items-center justify-center transition-all hover:bg-[#196e8b] hover:text-white z-10"
                  aria-label="Proyecto anterior"
                >
                  <Icon icon="mdi:chevron-left" className="text-xl sm:text-2xl" />
                </button>
                <button
                  onClick={() => {
                    const maxIndex = Math.max(0, projects.length - slidesToShow)
                    setCurrentProjectIndex((prev) => (prev + 1) % (maxIndex + 1))
                  }}
                  className="hidden sm:flex absolute right-2 sm:right-4 lg:right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border-2 border-gray-200 hover:border-[#196e8b] shadow-lg items-center justify-center transition-all hover:bg-[#196e8b] hover:text-white z-10"
                  aria-label="Siguiente proyecto"
                >
                  <Icon icon="mdi:chevron-right" className="text-xl sm:text-2xl" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      </section>

      {/* ECOSISTEMA SOLNO */}
      <section id="ecosistema" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Efectos de fondo decorativos */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#196e8b]/10 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1a7fa0]/10 rounded-full blur-3xl -ml-48 -mb-48" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#196e8b]/5 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/30 bg-[#196e8b]/10 mb-6"
            >
              <Icon icon="mdi:earth" className="text-lg" />
              <span>Ecosistema SOLNO</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl font-bold mb-6 text-white"
            >
              Ecosistema SOLNO
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-4"
            >
              El Ecosistema SOLNO reúne nuestras plataformas y soluciones propias, diseñadas para cubrir las necesidades tecnológicas de empresas modernas desde un solo lugar.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-base text-gray-400 max-w-2xl mx-auto"
            >
              Cada proyecto funciona de forma independiente, pero juntos crean una infraestructura sólida, escalable y en constante evolución.
            </motion.p>
          </div>

          {/* Cards del Ecosistema */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: "mdi:robot",
                emoji: "",
                title: "Solno Bot",
                description: "Chatbots inteligentes para atención automatizada y comunicación digital.",
                features: [
                  "Atención al cliente 24/7",
                  "Integración con sitios web y mensajería",
                  "Respuestas automatizadas y flujos inteligentes",
                  "Soporte comercial y operativo"
                ],
                gradient: "from-blue-500 to-cyan-500",
                bgGradient: "from-blue-500/10 to-cyan-500/10"
              },
              {
                icon: "mdi:office-building",
                emoji: "",
                title: "Solno Enterprise",
                description: "Plataformas empresariales y sistemas a medida para operaciones internas.",
                features: [
                  "Sistemas administrativos personalizados",
                  "Paneles de control y gestión",
                  "Automatización de procesos",
                  "Soluciones escalables para empresas"
                ],
                gradient: "from-purple-500 to-pink-500",
                bgGradient: "from-purple-500/10 to-pink-500/10"
              },
              {
                icon: "mdi:chart-line",
                emoji: "",
                title: "Solno CRM",
                description: "Gestión inteligente de clientes, ventas y seguimiento.",
                features: [
                  "Registro y administración de clientes",
                  "Seguimiento de prospectos y ventas",
                  "Historial de interacciones",
                  "Reportes y métricas clave"
                ],
                gradient: "from-green-500 to-emerald-500",
                bgGradient: "from-green-500/10 to-emerald-500/10"
              },
              {
                icon: "mdi:cloud",
                emoji: "",
                title: "Solno Hosting",
                description: "Infraestructura digital para alojar proyectos y servicios.",
                features: [
                  "Hosting web y VPS",
                  "Dominios y correos corporativos",
                  "Infraestructura optimizada",
                  "Soporte técnico y mantenimiento"
                ],
                gradient: "from-orange-500 to-red-500",
                bgGradient: "from-orange-500/10 to-red-500/10"
              }
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="h-full bg-gray-800/50 backdrop-blur-sm border-2 border-gray-700/50 rounded-2xl p-6 hover:border-[#196e8b]/50 transition-all duration-300 relative overflow-hidden">
                  {/* Fondo con gradiente sutil */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  {/* Contenido */}
                  <div className="relative z-10">
                    {/* Header con emoji e icono */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon icon={product.icon} className="text-2xl text-white" />
                      </div>
                      <div>
                        <div className="text-2xl mb-1">{product.emoji}</div>
                        <h3 className="text-xl font-bold text-white">{product.title}</h3>
                      </div>
                    </div>

                    {/* Descripción */}
                    <p className="text-gray-300 text-sm mb-5 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Funciones principales */}
                    <div className="mb-6">
                      <div className="text-xs font-semibold text-[#196e8b] mb-3 uppercase tracking-wide">
                        Funciones principales:
                      </div>
                      <ul className="space-y-2">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                            <Icon icon="mdi:check-circle" className={`text-[#196e8b] text-base flex-shrink-0 mt-0.5`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.open("https://wa.me/523222153935", "_blank")}
                      className={`w-full px-4 py-3 rounded-lg bg-gradient-to-r ${product.gradient} text-white font-semibold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2 group/btn`}
                    >
                      <span>Conocer más</span>
                      <Icon icon="mdi:arrow-right" className="text-lg group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sección "¿Por qué Ecosistema SOLNO?" */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-gray-800/30 backdrop-blur-sm border-2 border-gray-700/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden"
          >
            {/* Fondo decorativo */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#196e8b]/5 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] flex items-center justify-center">
                  <Icon icon="mdi:lightbulb-on" className="text-2xl text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  ¿Por qué Ecosistema SOLNO?
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: "mdi:code-braces",
                    title: "Soluciones desarrolladas internamente",
                    desc: "Control total del código y funcionalidades"
                  },
                  {
                    icon: "mdi:link-variant",
                    title: "Integración entre plataformas",
                    desc: "Todas las soluciones trabajan en conjunto"
                  },
                  {
                    icon: "mdi:server-network",
                    title: "Control total de la infraestructura",
                    desc: "Gestión completa de servidores y recursos"
                  },
                  {
                    icon: "mdi:chart-line-variant",
                    title: "Crecimiento y escalabilidad garantizados",
                    desc: "Preparado para crecer con tu negocio"
                  }
                ].map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#196e8b]/20 border border-[#196e8b]/30 flex items-center justify-center flex-shrink-0">
                      <Icon icon={benefit.icon} className="text-xl text-[#196e8b]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">{benefit.title}</h4>
                      <p className="text-gray-400 text-sm">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Frase de cierre */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <p className="text-xl sm:text-2xl text-gray-200 font-light italic max-w-3xl mx-auto">
              Un ecosistema diseñado para construir, operar y escalar negocios digitales.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* TECNOLOGÍAS */}
      <section id="tecnologias" className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-4">
              Tecnologías
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">
              Stack tecnológico
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Utilizamos las tecnologías más modernas y confiables del mercado
            </p>
          </div>

          <div className="space-y-8">
            {/* Desarrollo Web */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Desarrollo Web</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {[
                  { name: "React", icon: "mdi:react" },
                  { name: "Next.js", icon: "mdi:web" },
                  { name: "Vue.js", icon: "mdi:vuejs" },
                  { name: "Angular", icon: "mdi:angular" },
                  { name: "Node.js", icon: "mdi:nodejs" },
                  { name: "TypeScript", icon: "mdi:language-typescript" },
                  { name: "Python", icon: "mdi:language-python" },
                  { name: "Django", icon: "mdi:language-python" },
                  { name: "Laravel", icon: "mdi:laravel" },
                  { name: "PHP", icon: "mdi:language-php" },
                  { name: "Java", icon: "mdi:language-java" },
                  { name: "Spring", icon: "mdi:language-java" }
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:border-[#196e8b] transition-all shadow-sm hover:shadow-md"
                  >
                    <Icon icon={tech.icon} className="text-3xl text-[#196e8b] mx-auto mb-1.5" />
                    <div className="text-xs font-medium text-gray-700">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aplicaciones Móviles */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Aplicaciones Móviles</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {[
                  { name: "React Native", icon: "mdi:react" },
                  { name: "Flutter", icon: "mdi:cellphone" },
                  { name: "Swift", icon: "mdi:language-swift" },
                  { name: "Kotlin", icon: "mdi:language-kotlin" },
                  { name: "Ionic", icon: "mdi:cellphone-android" },
                  { name: "Xamarin", icon: "mdi:xamarin" }
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:border-[#196e8b] transition-all shadow-sm hover:shadow-md"
                  >
                    <Icon icon={tech.icon} className="text-3xl text-[#196e8b] mx-auto mb-1.5" />
                    <div className="text-xs font-medium text-gray-700">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bases de Datos */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Bases de Datos</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {[
                  { name: "PostgreSQL", icon: "mdi:database" },
                  { name: "MySQL", icon: "mdi:database" },
                  { name: "MongoDB", icon: "mdi:database" },
                  { name: "Redis", icon: "mdi:database" },
                  { name: "Firebase", icon: "mdi:firebase" },
                  { name: "SQL Server", icon: "mdi:database" }
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:border-[#196e8b] transition-all shadow-sm hover:shadow-md"
                  >
                    <Icon icon={tech.icon} className="text-3xl text-[#196e8b] mx-auto mb-1.5" />
                    <div className="text-xs font-medium text-gray-700">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cloud & DevOps */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cloud & DevOps</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {[
                  { name: "AWS", icon: "mdi:aws" },
                  { name: "Azure", icon: "mdi:azure" },
                  { name: "Google Cloud", icon: "mdi:google-cloud" },
                  { name: "Docker", icon: "mdi:docker" },
                  { name: "Kubernetes", icon: "mdi:kubernetes" },
                  { name: "Git", icon: "mdi:git" }
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-200 rounded-lg p-3 text-center hover:border-[#196e8b] transition-all shadow-sm hover:shadow-md"
                  >
                    <Icon icon={tech.icon} className="text-3xl text-[#196e8b] mx-auto mb-1.5" />
                    <div className="text-xs font-medium text-gray-700">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
          <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
            Testimonios
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        {/* Carrusel de Testimonios Mejorado */}
        <div className="relative">
          {/* Contenedor del carrusel */}
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              className="flex"
              animate={{
                x: `-${currentTestimonialIndex * 100}%`
              }}
              transition={{
                duration: 0.5,
                ease: "easeInOut"
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="min-w-full px-4 sm:px-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="max-w-4xl mx-auto"
                  >
                    {/* Tarjeta principal del testimonio */}
                    <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border-2 border-gray-100 relative overflow-hidden group">
                      {/* Fondo con gradiente sutil */}
                      <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${t.gradient} opacity-5 rounded-full blur-3xl -mr-48 -mt-48 group-hover:opacity-10 transition-opacity`} />
                      
                      {/* Icono de comillas decorativo */}
                      <div className="absolute top-8 left-8 opacity-10">
                        <Icon icon="mdi:format-quote-open" className="text-9xl text-[#196e8b]" />
                      </div>

                      <div className="relative z-10">
                        {/* Rating con estrellas */}
                        <div className="flex gap-1 mb-6 justify-center sm:justify-start">
                          {[...Array(t.rating)].map((_, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + idx * 0.1 }}
                            >
                              <Icon icon="mdi:star" className="text-2xl text-yellow-400 fill-current" />
                            </motion.div>
                          ))}
                        </div>

                        {/* Texto del testimonio */}
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 text-center sm:text-left font-light italic relative z-10"
                        >
                          &ldquo;{t.text}&rdquo;
                        </motion.p>

                        {/* Información del cliente */}
                        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 pt-6 border-t border-gray-200">
                          {/* Avatar con gradiente */}
                          <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}>
                            <Icon icon={t.avatar} className="text-4xl text-white" />
                          </div>
                          
                          <div className="text-center sm:text-left">
                            <div className="font-bold text-lg text-gray-900 mb-1">{t.name}</div>
                            <div className="text-sm text-[#196e8b] font-semibold mb-1">{t.role}</div>
                            <div className="text-sm text-gray-500">{t.company}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Controles de navegación */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Botón anterior */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setCurrentTestimonialIndex((prev) => 
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 hover:border-[#196e8b] shadow-lg flex items-center justify-center transition-all hover:bg-[#196e8b] hover:text-white group"
              aria-label="Testimonio anterior"
            >
              <Icon icon="mdi:chevron-left" className="text-2xl text-gray-600 group-hover:text-white" />
            </motion.button>

            {/* Indicadores */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonialIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === currentTestimonialIndex
                      ? "bg-[#196e8b] w-8"
                      : "bg-gray-300 hover:bg-gray-400 w-2"
                  }`}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            {/* Botón siguiente */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setCurrentTestimonialIndex((prev) => 
                  prev === testimonials.length - 1 ? 0 : prev + 1
                )
              }}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 hover:border-[#196e8b] shadow-lg flex items-center justify-center transition-all hover:bg-[#196e8b] hover:text-white group"
              aria-label="Siguiente testimonio"
            >
              <Icon icon="mdi:chevron-right" className="text-2xl text-gray-600 group-hover:text-white" />
            </motion.button>
          </div>

          {/* Grid de miniaturas (opcional, para desktop) */}
          <div className="hidden lg:grid grid-cols-5 gap-4 mt-12 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.button
                key={i}
                onClick={() => setCurrentTestimonialIndex(i)}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  i === currentTestimonialIndex
                    ? "border-[#196e8b] bg-[#196e8b]/5 shadow-lg"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center mx-auto mb-2`}>
                  <Icon icon={t.avatar} className="text-xl text-white" />
                </div>
                <div className="text-xs font-semibold text-gray-700 text-center truncate">{t.name}</div>
                <div className="text-xs text-gray-500 text-center truncate">{t.company}</div>
              </motion.button>
            ))}
          </div>
        </div>
        </motion.div>
      </section>

      {/* EQUIPO DE TRABAJO */}
      <section id="equipo" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Equipo
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
              Nuestro equipo de trabajo
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conoce a los integrantes que hacen posible cada proyecto exitoso
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Juan Valencia",
                role: "Encargado Desarrollo",
                description: "Coordina al equipo de desarrollo y se encarga de la ejecución de los proyectos",
                image: "mdi:account-circle",
                photo: "/juan.jpg",
                roleIcon: "mdi:code-tags"
              },
              {
                name: "Carlos Alonso",
                role: "Community Manager",
                description: "Coordina y gestiona los proyectos de desarrollo",
                image: "mdi:account-circle",
                photo: "/carlos.jpeg",
                roleIcon: "mdi:clipboard-check"
              },
              {
                name: "Cristopher Pelayo",
                role: "Finanzas",
                description: "Administra las finanzas de la empresa",
                image: "mdi:account-circle",
                photo: "/cristo.jpg",
                roleIcon: "mdi:calculator"
              },
              {
                name: "Ing. Diego Merino",
                role: "Desarrollador Full Stack",
                description: "Desarrolla aplicaciones y sitios web",
                image: "mdi:account-circle",
                photo: "/diego.png",
                roleIcon: "mdi:code-tags"
              },
              {
                name: "Pablo Sánchez",
                role: "Desarrollador Frontend",
                description: "Desarrolla aplicaciones y sitios web",
                image: "mdi:account-circle",
                photo: "/sanchez.jpg",
                roleIcon: "mdi:code-tags"
              },
              {
                name: "Edgar Zaul",
                role: "Desarrollador Backend",
                description: "Desarrolla sistemas y APIs del lado del servidor",
                image: "mdi:account-circle",
                photo: "/edgar.jpeg",
                roleIcon: "mdi:code-tags"
              },
              {
                name: "José Diaz",
                role: "Desarrollador Frontend",
                description: "Desarrolla aplicaciones y sitios web",
                image: "mdi:account-circle",
                photo: "/diaz.png",
                roleIcon: "mdi:code-tags"
              }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-[#196e8b] transition-all shadow-md hover:shadow-xl group relative overflow-hidden"
              >
                {/* Efecto de fondo sutil */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#196e8b]/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-[#196e8b]/10 transition-colors" />
                
                <div className="relative z-10">
                  {/* Avatar */}
                  <div className="mb-6">
                    <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden shadow-lg group-hover:shadow-xl relative">
                      {(member as any).photo ? (
                        <Image 
                          src={(member as any).photo} 
                          alt={`${member.name} - ${member.role} en SOLNO`}
                          width={112}
                          height={112}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Icon icon={member.image} className="text-6xl text-white" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#196e8b]/20 to-transparent" />
                    </div>
                  </div>

                  {/* Información */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#196e8b] transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-[#196e8b] font-semibold text-base mb-4 flex items-center justify-center gap-2">
                    <Icon icon={(member as any).roleIcon || "mdi:account"} className="text-lg" />
                    <span>{member.role}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TRABAJOS DISPONIBLES */}
      <section id="trabajos" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Carreras
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
              Únete a nuestro equipo
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estamos buscando talento para hacer crecer nuestro equipo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Encargado de Marketing",
                type: "Tiempo completo",
                location: "Remoto / Híbrido",
                description: "Buscamos un profesional creativo y estratégico para liderar nuestras iniciativas de marketing digital.",
                requirements: [
                  "Experiencia mínima de 2 años en marketing digital",
                  "Conocimiento en SEO, SEM y redes sociales",
                  "Manejo de herramientas de análisis (Google Analytics, Facebook Ads)",
                  "Capacidad para crear estrategias de contenido",
                  "Experiencia en email marketing y automatizaciones",
                  "Conocimiento de diseño básico (Canva, Figma)"
                ],
                benefits: [
                  "Salario competitivo",
                  "Trabajo remoto flexible",
                  "Crecimiento profesional",
                  "Ambiente de trabajo dinámico"
                ],
                icon: "mdi:bullhorn"
              },
              {
                title: "Diseñador Gráfico",
                type: "Tiempo completo",
                location: "Remoto / Híbrido",
                description: "Buscamos un diseñador creativo para crear material visual impactante para nuestros proyectos y marca.",
                requirements: [
                  "Portafolio sólido en diseño gráfico",
                  "Dominio de Adobe Creative Suite (Photoshop, Illustrator, InDesign)",
                  "Experiencia en diseño de identidad de marca",
                  "Conocimiento en diseño web y UI/UX",
                  "Creatividad y atención al detalle",
                  "Capacidad para trabajar bajo presión y cumplir deadlines"
                ],
                benefits: [
                  "Salario competitivo",
                  "Trabajo remoto flexible",
                  "Proyectos diversos y desafiantes",
                  "Oportunidades de crecimiento"
                ],
                icon: "mdi:palette"
              }
            ].map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-[#196e8b] transition-all shadow-md hover:shadow-xl"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0">
                    <Icon icon={job.icon} className="text-3xl text-[#196e8b]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 mb-3">
                      <span className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
                        {job.type}
                      </span>
                      <span className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
                        {job.location}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{job.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Icon icon="mdi:check-circle" className="text-[#196e8b]" />
                      Requisitos
                    </h4>
                    <ul className="space-y-2">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <Icon icon="mdi:circle-small" className="text-[#196e8b] mt-1 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Icon icon="mdi:gift" className="text-[#196e8b]" />
                      Beneficios
                    </h4>
                    <ul className="space-y-2">
                      {job.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <Icon icon="mdi:star" className="text-[#196e8b] mt-1 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.open("https://wa.me/523222153935?text=Hola, estoy interesado en la vacante de " + job.title, "_blank")}
                    className="w-full px-6 py-3 rounded-lg bg-[#196e8b] text-white font-semibold hover:bg-[#1a7fa0] transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon icon="mdi:send" className="text-lg" />
                    <span>Postularme</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section id="preguntas-frecuentes" className="py-24 sm:py-32 px-4 sm:px-6 max-w-4xl mx-auto bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Preguntas frecuentes
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
              Resolvemos tus dudas
            </h2>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
          {[
            {
              question: "¿Cuánto tiempo toma desarrollar un proyecto?",
              answer: "El tiempo varía según la complejidad del proyecto. Proyectos pequeños pueden tomar 2-4 semanas, mientras que sistemas empresariales complejos pueden requerir 3-6 meses. Siempre proporcionamos un cronograma detallado en la propuesta inicial."
            },
            {
              question: "¿Qué tecnologías utilizan?",
              answer: "Utilizamos las tecnologías más modernas y adecuadas para cada proyecto. Trabajamos con React, Next.js, Node.js, Python, bases de datos SQL y NoSQL, cloud services (AWS, Azure), y más. Elegimos la mejor stack según las necesidades específicas."
            },
            {
              question: "¿Ofrecen soporte después de la entrega?",
              answer: "Sí, ofrecemos soporte continuo y mantenimiento. Incluimos un período de garantía post-entrega y planes de soporte mensuales para asegurar que tu sistema funcione perfectamente y se mantenga actualizado."
            },
            {
              question: "¿Cómo funciona el proceso de pago?",
              answer: "Trabajamos con pagos por etapas. Típicamente dividimos el proyecto en fases con pagos asociados a la entrega de cada fase. Esto te permite tener control sobre el progreso y asegura transparencia en todo el proceso."
            },
            {
              question: "¿Pueden trabajar con nuestro equipo existente?",
              answer: "Absolutamente. Colaboramos estrechamente con tu equipo, adaptándonos a tus procesos y metodologías. Ofrecemos capacitación y documentación completa para que tu equipo pueda trabajar eficientemente con la nueva solución."
            }
          ].map((faq, i) => {
            const isOpen = openFaq === i
            return (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-[#196e8b] transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-gray-900 font-semibold text-lg flex-1">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <Icon icon="mdi:chevron-down" className="text-[#196e8b] text-2xl" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-600 text-base leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
        </motion.div>
      </section>

      {/* ACERCA DE */}
      <section id="acerca-de" className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <div className="inline-block text-[#196e8b] text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full border border-[#196e8b]/20 bg-[#196e8b]/5 mb-6">
              Acerca de
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
              Contáctanos
            </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estamos listos para ayudarte a transformar tu negocio con tecnología
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Columna izquierda - Información */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:map-marker" className="text-2xl text-[#196e8b]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Ubicación</div>
                    <div className="text-gray-600">Nuevo Nayarit, México</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:phone" className="text-2xl text-[#196e8b]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Teléfono</div>
                    <a href="tel:+523222153935" className="text-gray-600 hover:text-[#196e8b] transition-colors">
                      322 215 39 35
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0">
                    <Icon icon="mdi:email" className="text-2xl text-[#196e8b]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Email</div>
                    <a href="mailto:techsolno@gmail.com" className="text-gray-600 hover:text-[#196e8b] transition-colors">
                      techsolno@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Redes sociales */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Síguenos</h3>
              <div className="flex gap-4">
                {[
                  { icon: "mdi:linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/solno-tech-9834713a2" },
                  { icon: "mdi:instagram", name: "Instagram", url: "https://www.instagram.com/techsolno/" },
                  { icon: "mdi:facebook", name: "Facebook", url: "https://www.facebook.com/profile.php?id=61574959247907" },
                  { icon: "mdi:youtube", name: "YouTube", url: "https://www.youtube.com/@SOLNOSolucionesTecnol%C3%B3gicas" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-gray-100 hover:bg-[#196e8b] text-gray-600 hover:text-white flex items-center justify-center transition-all"
                  >
                    <Icon icon={social.icon} className="text-2xl" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha - Formulario */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicita información</h3>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              // Aquí puedes agregar la lógica de envío del formulario
              alert("Formulario enviado. Nos pondremos en contacto contigo pronto.");
            }}>
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#196e8b] focus:border-transparent outline-none"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#196e8b] focus:border-transparent outline-none"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#196e8b] focus:border-transparent outline-none"
                  placeholder="322 215 39 35"
                />
              </div>

              <div>
                <label htmlFor="servicio" className="block text-sm font-medium text-gray-700 mb-2">
                  Servicio de interés
                </label>
                <select
                  id="servicio"
                  name="servicio"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#196e8b] focus:border-transparent outline-none"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="desarrollo-software">Desarrollo de Software</option>
                  <option value="plataformas-empresariales">Plataformas Empresariales</option>
                  <option value="aplicaciones-moviles">Aplicaciones Móviles</option>
                  <option value="infraestructura">Infraestructura & Hosting</option>
                  <option value="consultoria">Consultoría</option>
                </select>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#196e8b] focus:border-transparent outline-none resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
              </div>

              {/* Cloudflare Turnstile */}
              <div className="flex justify-center">
                <div
                  className="cf-turnstile"
                  data-sitekey="1x00000000000000000000AA"
                  data-callback="onTurnstileSuccess"
                  data-error-callback="onTurnstileError"
                  data-expired-callback="onTurnstileExpired"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!turnstileToken}
                className="w-full px-6 py-4 rounded-lg bg-[#196e8b] text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Enviar solicitud
              </motion.button>
            </form>
          </div>
        </div>
        </motion.div>
      </section>

      {/* FOOTER MEJORADO */}
      <footer className="border-t border-gray-200 py-8 sm:py-10 px-4 sm:px-6 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-sm sm:text-base text-gray-600 relative z-10">
          <div className="flex items-center gap-3">
            <span className="font-medium">© {new Date().getFullYear()} SOLNO</span>
            <span className="text-gray-400">·</span>
            <span className="text-[#196e8b] font-semibold">Soluciones Ahora</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#196e8b] transition-colors duration-200 font-medium">Privacidad</a>
            <a href="#" className="hover:text-[#196e8b] transition-colors duration-200 font-medium">Términos</a>
            <a href="#servicios" className="hover:text-[#196e8b] transition-colors duration-200 font-medium">Servicios</a>
          </div>
        </div>
      </footer>

      {/* CHATBOT - Popup de Bienvenida */}
      {showWelcomePopup && !chatbotOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 left-4 sm:left-auto z-50 max-w-sm mx-auto sm:mx-0"
        >
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-gray-100 p-6 relative overflow-hidden">
            {/* Efecto de fondo sutil */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#196e8b]/5 rounded-full blur-2xl -mr-16 -mt-16" />
            
            <button
              onClick={() => setShowWelcomePopup(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors z-10"
            >
              <Icon icon="mdi:close" className="text-lg" />
            </button>
            
            <div className="flex items-start gap-4 mb-5 relative z-10">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] flex items-center justify-center flex-shrink-0 shadow-lg"
              >
                <Icon icon="mdi:robot" className="text-2xl text-white" />
              </motion.div>
              <div className="flex-1 pt-1">
                <div className="font-bold text-gray-900 mb-1 text-base">Asesor Virtual SOLNO</div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-gray-500 font-medium">En línea</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  ¡Hola! 👋 Bienvenido a SOLNO. Soy tu asesor virtual y estoy aquí para ayudarte con cualquier duda sobre nuestros servicios.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3 relative z-10">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setChatbotOpen(true); setShowWelcomePopup(false) }}
                className="flex-1 px-5 py-3 bg-gradient-to-r from-[#196e8b] to-[#1a7fa0] text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Icon icon="mdi:message-text" className="text-lg" />
                <span>Iniciar chat</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowWelcomePopup(false)}
                className="px-5 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all"
              >
                Cerrar
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Chatbot Window */}
      {chatbotOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-4 right-4 sm:right-6 left-4 sm:left-auto z-50 w-[calc(100%-2rem)] sm:w-96 h-[calc(100vh-8rem)] sm:h-[600px] max-h-[600px] bg-white rounded-2xl shadow-2xl border-2 border-gray-100 flex flex-col overflow-hidden"
        >
          {/* Header Mejorado */}
          <div className="bg-gradient-to-r from-[#196e8b] to-[#1a7fa0] text-white p-5 flex items-center justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            <div className="flex items-center gap-3 relative z-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30"
              >
                <Icon icon="mdi:robot" className="text-2xl" />
              </motion.div>
              <div>
                <div className="font-bold text-base">Asesor Virtual</div>
                <div className="flex items-center gap-2 text-xs text-white/90">
                  <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  <span>En línea • Responde al instante</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setChatbotOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors relative z-10"
            >
              <Icon icon="mdi:close" className="text-lg" />
            </button>
          </div>

          {/* Messages Mejorado */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 rounded-full bg-[#196e8b]/10 flex items-center justify-center mx-auto mb-4"
                >
                  <Icon icon="mdi:robot" className="text-3xl text-[#196e8b]" />
                </motion.div>
                <p className="text-gray-500 text-sm">Iniciando conversación...</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-full bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0 mb-1">
                    <Icon icon="mdi:robot" className="text-lg text-[#196e8b]" />
                  </div>
                )}
                <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] text-white rounded-br-sm'
                    : 'bg-white text-gray-900 border-2 border-gray-100 rounded-bl-sm'
                }`}>
                  <p className="text-sm leading-relaxed font-medium">{msg.text}</p>
                  <div className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                    {msg.time}
                  </div>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-[#196e8b]/10 flex items-center justify-center flex-shrink-0 mb-1">
                    <Icon icon="mdi:account" className="text-lg text-[#196e8b]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Quick Actions Mejorado */}
          {messages.length === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-5 py-4 border-t border-gray-200 bg-white"
            >
              <div className="text-xs text-gray-500 mb-3 font-semibold uppercase tracking-wide">Acciones rápidas:</div>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={action.action}
                    className="px-4 py-2 text-xs bg-gray-100 hover:bg-[#196e8b] hover:text-white text-gray-700 rounded-xl transition-all font-medium flex items-center gap-1.5"
                  >
                    <Icon icon="mdi:arrow-right" className="text-sm" />
                    {action.text}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Input Mejorado */}
          <div className="p-4 border-t-2 border-gray-100 bg-white">
            <div className="flex gap-2 items-end">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escribe tu mensaje..."
                  className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#196e8b] focus:border-[#196e8b] outline-none transition-all bg-gray-50 focus:bg-white"
                />
                <button
                  onClick={() => handleSendMessage()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#196e8b]/10 hover:bg-[#196e8b]/20 flex items-center justify-center transition-colors"
                >
                  <Icon icon="mdi:emoticon-happy" className="text-lg text-[#196e8b]" />
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim()}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] text-white hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon icon="mdi:send" className="text-xl" />
              </motion.button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Presiona Enter para enviar
            </p>
          </div>
        </motion.div>
      )}

      {/* Chatbot Button (si está cerrado) */}
      {!chatbotOpen && !showWelcomePopup && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setChatbotOpen(true)}
          className="fixed bottom-6 right-6 z-[100] w-16 h-16 bg-gradient-to-br from-[#196e8b] to-[#1a7fa0] text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all group relative overflow-hidden"
          style={{ position: 'fixed' }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
          <Icon icon="mdi:robot" className="text-2xl relative z-10" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-white/30"
          />
        </motion.button>
      )}

    </main>
  )
}
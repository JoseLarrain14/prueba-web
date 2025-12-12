# Biofixion - Sitio Web Tecnológico

Rediseño moderno y tecnológico del sitio web de Biofixion, una inmobiliaria especializada en venta, arriendo y administración de propiedades.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para type safety
- **Tailwind CSS** para estilos modernos
- **Framer Motion** para animaciones fluidas
- **Lucide React** para iconografía moderna
- **Diseño responsive** mobile-first
- **Glassmorphism** y efectos modernos
- **Animaciones y microinteracciones**

## 🎨 Diseño

El diseño mantiene los colores de la marca original:
- **Verde primario** (#009b81) para elementos principales
- **Naranja/dorado** (#ff9800) para acentos
- Efectos de glassmorphism y gradientes modernos
- Animaciones suaves y profesionales

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm start
```

## 🏗️ Estructura del Proyecto

```
biofixion-web/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── Navigation.tsx      # Barra de navegación
│   ├── Hero.tsx           # Sección hero con animaciones
│   ├── Services.tsx       # Servicios de venta
│   ├── RentalSection.tsx  # Sección de arriendo
│   ├── Plans.tsx          # Planes de administración
│   ├── InvestmentSection.tsx  # Inversión
│   ├── Testimonials.tsx   # Testimonios de clientes
│   ├── ContactForm.tsx    # Formulario de contacto
│   └── Footer.tsx         # Pie de página
├── public/                # Archivos estáticos
├── tailwind.config.ts     # Configuración de Tailwind
├── tsconfig.json          # Configuración de TypeScript
└── package.json           # Dependencias

```

## 🎯 Secciones del Sitio

1. **Hero Section** - Presentación principal con animaciones
2. **Servicios de Venta** - 3 pasos del proceso (Cierres, Marketing, Legal)
3. **Arriendo** - Información sobre arriendo y administración
4. **Planes** - 3 planes de administración con pricing
5. **Inversión** - Sección para inversores con calculadora
6. **Testimonios** - Opiniones de clientes reales
7. **Contacto** - Formulario de contacto con validación
8. **Footer** - Links, redes sociales y contacto

## 🔧 Características Técnicas

### Animaciones
- Scroll reveal con Framer Motion
- Hover effects en todos los elementos interactivos
- Transiciones suaves entre estados
- Animaciones de carga para elementos

### Optimizaciones
- Server Components por defecto
- Lazy loading de componentes
- Imágenes optimizadas con Next.js Image
- CSS optimizado con Tailwind CSS

### Accesibilidad
- Navegación por teclado
- ARIA labels apropiados
- Contraste de colores adecuado
- Semántica HTML correcta

## 📱 Responsive

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🌐 Deploy

El sitio está listo para deploy en:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- Cualquier hosting con soporte para Node.js

```bash
# Deploy en Vercel
npm install -g vercel
vercel
```

## 📧 Contacto

- **Email**: contacto@biofixion.cl
- **Teléfono**: +56 49 688 357
- **Dirección**: Avenida Tabancura 1515, Oficina 302, Las Condes, Santiago

## 📄 Licencia

© 2025 Biofixion - Cuidamos tu inversión


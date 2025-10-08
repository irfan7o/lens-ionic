// Ionic Environment Configuration for Production
export const environment = {
  production: true,
  
  // Production API Configuration
  apiUrl: 'https://api.lens-scanner.com',
  
  // AI/ML Service Configuration
  aiService: {
    googleVision: {
      apiKey: 'YOUR_PRODUCTION_GOOGLE_VISION_API_KEY',
      endpoint: 'https://vision.googleapis.com/v1/images:annotate'
    },
    customApi: {
      endpoint: 'https://api.lens-scanner.com/identify',
      apiKey: 'YOUR_PRODUCTION_API_KEY'
    },
    useMockData: false // Use real AI service in production
  },
  
  // Indonesian E-commerce Platform URLs
  ecommerce: {
    shopee: 'https://shopee.co.id/search?keyword=',
    tokopedia: 'https://www.tokopedia.com/search?st=product&q=',
    lazada: 'https://www.lazada.co.id/catalog/?q=',
    bukalapak: 'https://www.bukalapak.com/products?search%5Bkeywords%5D=',
    blibli: 'https://www.blibli.com/backend/search/products?searchTerm=',
    jdid: 'https://www.jd.id/search?keyword='
  },
  
  // App Configuration
  app: {
    name: 'Lens Scanner',
    version: '1.0.0',
    supportEmail: 'support@lens-scanner.com',
    websiteUrl: 'https://lens-scanner.com'
  },
  
  // Analytics & Monitoring (enabled for production)
  analytics: {
    firebase: {
      enabled: true,
      config: {
        apiKey: "YOUR_FIREBASE_API_KEY",
        authDomain: "lens-scanner.firebaseapp.com",
        projectId: "lens-scanner",
        storageBucket: "lens-scanner.appspot.com",
        messagingSenderId: "123456789",
        appId: "1:123456789:web:abcdef123456"
      }
    },
    sentry: {
      enabled: true,
      dsn: 'YOUR_SENTRY_DSN'
    }
  }
};

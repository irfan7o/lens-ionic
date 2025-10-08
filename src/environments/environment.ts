// Ionic Environment Configuration for Development
export const environment = {
  production: false,
  
  // API Configuration
  apiUrl: 'https://api.lens-scanner.com', // Replace with your actual API
  
  // AI/ML Service Configuration
  aiService: {
    // Google Cloud Vision API
    googleVision: {
      apiKey: 'YOUR_GOOGLE_VISION_API_KEY',
      endpoint: 'https://vision.googleapis.com/v1/images:annotate'
    },
    
    // Custom AI API
    customApi: {
      endpoint: '/api/identify',
      apiKey: 'YOUR_API_KEY'
    },
    
    // Use mock data for development
    useMockData: true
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
  
  // Analytics & Monitoring (disabled for development)
  analytics: {
    firebase: {
      enabled: false,
      config: {}
    },
    sentry: {
      enabled: false,
      dsn: ''
    }
  }
};

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton, 
  IonIcon, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonChip, 
  IonSpinner, 
  IonGrid, 
  IonRow, 
  IonCol,
  ToastController,
  LoadingController
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Toast } from '@capacitor/toast';
import { Browser } from '@capacitor/browser';
import { addIcons } from 'ionicons';
import { 
  search, 
  camera, 
  cameraReverse, 
  images, 
  radioButtonOn, 
  checkmark, 
  storefront, 
  open 
} from 'ionicons/icons';

interface Product {
  id: string;
  name: string;
  description: string;
  confidence: number;
  category?: string;
  brand?: string;
}

interface EcommerceStore {
  name: string;
  baseUrl: string;
  icon: string;
  searchParam: string;
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton, 
    IonIcon, 
    IonCard, 
    IonCardContent, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonChip, 
    IonSpinner, 
    IonGrid, 
    IonRow, 
    IonCol
  ],
})
export class Tab1Page implements OnInit {
  previewImage: string | null = null;
  capturedImage: string | null = null;
  identifiedProduct: Product | null = null;
  isProcessing: boolean = false;
  hasMultipleCameras: boolean = false;
  
  ecommerceStores: EcommerceStore[] = [
    {
      name: 'Shopee',
      baseUrl: 'https://shopee.co.id/search',
      icon: '🛒',
      searchParam: 'keyword'
    },
    {
      name: 'Tokopedia',
      baseUrl: 'https://www.tokopedia.com/search',
      icon: '🛍️',
      searchParam: 'q'
    },
    {
      name: 'Lazada',
      baseUrl: 'https://www.lazada.co.id/catalog/',
      icon: '🏪',
      searchParam: 'q'
    },
    {
      name: 'Bukalapak',
      baseUrl: 'https://www.bukalapak.com/products',
      icon: '🛒',
      searchParam: 'search[keywords]'
    },
    {
      name: 'Blibli',
      baseUrl: 'https://www.blibli.com/search',
      icon: '🛍️',
      searchParam: 's'
    },
    {
      name: 'JD.ID',
      baseUrl: 'https://www.jd.id/search',
      icon: '🏪',
      searchParam: 'keyword'
    }
  ];

  // Mock product data for demo
  mockProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      description: 'Smartphone flagship Apple dengan chip A17 Pro, kamera 48MP ProRAW, dan layar Super Retina XDR 6.7 inci.',
      confidence: 0.94,
      category: 'Smartphone',
      brand: 'Apple'
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24 Ultra',
      description: 'Flagship Android dengan S Pen, kamera 200MP dengan AI, dan layar Dynamic AMOLED 2X 6.8 inci.',
      confidence: 0.89,
      category: 'Smartphone',
      brand: 'Samsung'
    },
    {
      id: '3',
      name: 'Nike Air Max 270',
      description: 'Sepatu lifestyle dengan teknologi Air Max terbesar, upper mesh breathable, dan desain nyaman.',
      confidence: 0.87,
      category: 'Sepatu',
      brand: 'Nike'
    },
    {
      id: '4',
      name: 'MacBook Air M3',
      description: 'Laptop ultra-tipis dengan chip M3 Apple Silicon, layar Liquid Retina 13.6 inci, battery 18 jam.',
      confidence: 0.91,
      category: 'Laptop',
      brand: 'Apple'
    }
  ];

  constructor(
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {
    // Add Ionic icons
    addIcons({
      search,
      camera,
      cameraReverse,
      images,
      radioButtonOn,
      checkmark,
      storefront,
      open
    });
  }

  ngOnInit() {
    this.checkCameraCapabilities();
  }

  async checkCameraCapabilities() {
    // Check if device has multiple cameras (front/back)
    this.hasMultipleCameras = true; // Assume true for demo
  }

  async capturePhoto() {
    try {
      // Haptic feedback
      await Haptics.impact({ style: ImpactStyle.Medium });

      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        this.capturedImage = image.dataUrl;
        await this.processImage();
      }
    } catch (error) {
      console.error('Camera error:', error);
      await this.showToast('Gagal mengakses kamera', 'danger');
    }
  }

  async selectFromGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      if (image.dataUrl) {
        this.capturedImage = image.dataUrl;
        await this.processImage();
      }
    } catch (error) {
      console.error('Gallery error:', error);
      await this.showToast('Gagal memilih gambar', 'danger');
    }
  }

  async switchCamera() {
    await Haptics.impact({ style: ImpactStyle.Light });
    // Camera switching logic would go here
    await this.showToast('Kamera switched', 'success');
  }

  async processImage() {
    this.isProcessing = true;
    
    const loading = await this.loadingController.create({
      message: 'Menganalisis produk...',
      spinner: 'circular'
    });
    await loading.present();

    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Select random product for demo
      const randomIndex = Math.floor(Math.random() * this.mockProducts.length);
      this.identifiedProduct = this.mockProducts[randomIndex];
      
      await Haptics.impact({ style: ImpactStyle.Heavy });
      await this.showToast('Produk berhasil diidentifikasi!', 'success');
      
    } catch (error) {
      console.error('Processing error:', error);
      await this.showToast('Gagal memproses gambar', 'danger');
    } finally {
      this.isProcessing = false;
      await loading.dismiss();
    }
  }

  retakePhoto() {
    this.capturedImage = null;
    this.identifiedProduct = null;
    this.previewImage = null;
  }

  getConfidencePercent(): number {
    return this.identifiedProduct ? Math.round(this.identifiedProduct.confidence * 100) : 0;
  }

  async openEcommerce(store: EcommerceStore) {
    if (!this.identifiedProduct) return;

    const searchQuery = encodeURIComponent(this.identifiedProduct.name);
    const url = `${store.baseUrl}?${store.searchParam}=${searchQuery}`;
    
    await Browser.open({ url });
    await Haptics.impact({ style: ImpactStyle.Light });
  }

  private async showToast(message: string, color: string = 'primary') {
    await Toast.show({
      text: message,
      duration: 'short',
      position: 'bottom'
    });
  }
}

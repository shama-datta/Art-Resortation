/**
 * Types & Interfaces for Art Restoration & Neural Style Transfer System
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

export type AppMode = 'restoration' | 'style_transfer' | 'pipeline' | 'damage_lab' | 'analytics' | 'codebase';

export interface SampleArtwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  type: 'damaged' | 'style' | 'clean';
  category?: 'painting' | 'architecture';
  damageType?: 'cracks' | 'fading' | 'tear_stain' | 'salt_efflorescence' | 'scratches' | 'masonry_crack' | 'stone_weathering' | 'spalling';
  imageUrl: string;
  description: string;
}

export interface RestorationParams {
  modelArchitecture: 'unet_inpainter' | 'cnn_autoencoder' | 'deep_image_prior';
  inpaintingAlgorithm: 'telea' | 'navier_stokes' | 'deep_learning';
  maskSensitivity: number; // 1 - 100
  inpaintingRadius: number; // 1 - 15
  denoiseStrength: number; // 0 - 100
  colorEnhancement: number; // 0 - 100 (CLAHE)
  contrastBoost: number; // 0 - 50
  iterations: number; // 10 - 200
  edgePreservationSensitivity?: number; // 1 - 100 for architectural edge preservation
  facadeSymmetryAlignment?: boolean;
}

export interface StyleTransferParams {
  styleWeight: number; // e.g. 1e4 to 1e8
  contentWeight: number; // e.g. 1 to 100
  tvWeight: number; // Total Variation weight
  iterations: number; // 10 to 300
  learningRate: number; // 0.001 to 0.1
  optimizer: 'adam' | 'lbfgs';
  vggLayers: {
    content: string[];
    style: string[];
  };
  preserveColor: boolean;
}

export interface IterationLoss {
  iteration: number;
  contentLoss: number;
  styleLoss: number;
  totalLoss: number;
  psnr?: number;
  ssim?: number;
}

export interface ProcessMetrics {
  psnr: number; // Peak Signal-to-Noise Ratio in dB
  ssim: number; // Structural Similarity Index (0 to 1)
  mse: number; // Mean Squared Error
  processingTimeMs: number;
  fidelityScore: number; // 0 - 100%
  restoredAreaPercent: number;
  histogramData: {
    bins: number[];
    originalRed: number[];
    originalGreen: number[];
    originalBlue: number[];
    processedRed: number[];
    processedGreen: number[];
    processedBlue: number[];
  };
}

export interface CodeFile {
  name: string;
  path: string;
  language: string;
  description: string;
  content: string;
}

export interface ArtAnalysisResponse {
  artworkName: string;
  estimatedEra: string;
  detectedDefects: string[];
  restorationAdvice: string;
  suggestedStylePairings: string[];
  confidenceScore: number;
}

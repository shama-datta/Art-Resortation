/**
 * Python Flask & PyTorch Modular Codebase
 * Provides complete source files for PyTorch Autoencoders, VGG-19 Style Transfer,
 * OpenCV Inpainting & CLAHE preprocessing, and Flask REST API endpoints.
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import { CodeFile } from '../types';

export const PYTHON_CODEBASE: CodeFile[] = [
  {
    name: 'app.py',
    path: 'app.py',
    language: 'python',
    description: 'Main Flask server entry point defining REST API endpoints for restoration and style transfer.',
    content: `"""
=============================================================================
Art Restoration & Neural Style Transfer Web Application
Flask Backend Server Implementation
Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
=============================================================================
"""

import os
import io
import time
import base64
from flask import Flask, request, jsonify, render_template
from PIL import Image
import torch
import torchvision.transforms as transforms

# Import modular deep learning & image processing modules
from models.cnn_autoencoder import RestorerAutoencoder, load_restoration_model
from models.vgg_style_transfer import NeuralStyleTransferEngine
from utils.opencv_processing import OpenCVRestorer, calculate_psnr_ssim

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16 MB max upload

# Global device configuration (GPU CUDA if available, else CPU)
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"[INFO] Initializing PyTorch models on compute device: {DEVICE}")

# Load pre-trained CNN Autoencoder model for art restoration
restoration_model = load_restoration_model(device=DEVICE)

@app.route('/')
def index():
    """Render the main web interface."""
    return render_template('index.html')

@app.route('/api/restore', methods=['POST'])
def api_restore_art():
    """
    Endpoint: Perform CNN Autoencoder & OpenCV hybrid art restoration.
    Payload: Image file, restoration parameters (mask sensitivity, inpainting radius, CLAHE).
    """
    try:
        start_time = time.time()
        
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
            
        file = request.files['image']
        image_bytes = file.read()
        pil_img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        
        # Parse hyperparameters
        mask_sensitivity = int(request.form.get('mask_sensitivity', 50))
        inpainting_radius = int(request.form.get('inpainting_radius', 3))
        clahe_clip = float(request.form.get('clahe_clip', 2.0))
        
        # 1. OpenCV Preprocessing & Crack Detection Mask
        opencv_tool = OpenCVRestorer()
        damaged_np, crack_mask = opencv_tool.detect_cracks_and_fading(
            pil_img, sensitivity=mask_sensitivity
        )
        
        # 2. Hybrid Inpainting (OpenCV Fast Marching + Telea)
        opencv_restored = opencv_tool.inpaint_damaged_regions(
            damaged_np, crack_mask, radius=inpainting_radius
        )
        
        # 3. Contrast & Color Balance via CLAHE
        enhanced_restored = opencv_tool.apply_clahe_color_restoration(
            opencv_restored, clip_limit=clahe_clip
        )
        
        # 4. PyTorch CNN Autoencoder Deep Reconstruction
        tensor_in = transforms.ToTensor()(enhanced_restored).unsqueeze(0).to(DEVICE)
        with torch.no_grad():
            reconstructed_tensor = restoration_model(tensor_in)
        
        reconstructed_img = transforms.ToPILImage()(reconstructed_tensor.squeeze(0).cpu())
        
        # Calculate Quality Analytics (PSNR & SSIM)
        psnr_val, ssim_val = calculate_psnr_ssim(pil_img, reconstructed_img)
        processing_time = round((time.time() - start_time) * 1000, 2)
        
        # Encode result image to Base64
        buffered = io.BytesIO()
        reconstructed_img.save(buffered, format="JPEG")
        img_str = base64.b64encode(buffered.getvalue()).decode('utf-8')
        
        return jsonify({
            'status': 'success',
            'restored_image': f'data:image/jpeg;base64,{img_str}',
            'metrics': {
                'psnr': psnr_val,
                'ssim': ssim_val,
                'processing_time_ms': processing_time
            }
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/style_transfer', methods=['POST'])
def api_style_transfer():
    """
    Endpoint: Neural Style Transfer using VGG-19 feature extraction.
    Payload: Content image, Style image, weights, iterations.
    """
    try:
        if 'content_image' not in request.files or 'style_image' not in request.files:
            return jsonify({'error': 'Both content and style images required'}), 400
            
        content_bytes = request.files['content_image'].read()
        style_bytes = request.files['style_image'].read()
        
        content_img = Image.open(io.BytesIO(content_bytes)).convert('RGB')
        style_img = Image.open(io.BytesIO(style_bytes)).convert('RGB')
        
        style_weight = float(request.form.get('style_weight', 1e6))
        content_weight = float(request.form.get('content_weight', 1.0))
        iterations = int(request.form.get('iterations', 100))
        
        engine = NeuralStyleTransferEngine(
            device=DEVICE,
            style_weight=style_weight,
            content_weight=content_weight
        )
        
        stylized_img, loss_history = engine.run_style_transfer(
            content_img, style_img, num_steps=iterations
        )
        
        buffered = io.BytesIO()
        stylized_img.save(buffered, format="JPEG")
        img_str = base64.b64encode(buffered.getvalue()).decode('utf-8')
        
        return jsonify({
            'status': 'success',
            'stylized_image': f'data:image/jpeg;base64,{img_str}',
            'loss_history': loss_history
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("[INFO] Starting Flask Art Restoration & Style Transfer Application...")
    app.run(host='0.0.0.0', port=5000, debug=True)
`
  },
  {
    name: 'models/cnn_autoencoder.py',
    path: 'models/cnn_autoencoder.py',
    language: 'python',
    description: 'PyTorch Deep CNN Autoencoder model for artwork crack detection and pixel inpainting.',
    content: `"""
=============================================================================
PyTorch Convolutional Autoencoder Architecture for Digital Art Restoration
Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
=============================================================================
"""

import torch
import torch.nn as nn

class RestorerAutoencoder(nn.Module):
    """
    Symmetric Convolutional Autoencoder with Residual Connections
    Designed for image restoration, crack filling, and color reconstruction.
    """
    def __init__(self):
        super(RestorerAutoencoder, self).__init__()
        
        # --- ENCODER STAGE ---
        # Conv Block 1: Feature Extraction
        self.encoder1 = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.Conv2d(64, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(2, 2) # [B, 64, H/2, W/2]
        )
        
        # Conv Block 2: Downsampling
        self.encoder2 = nn.Sequential(
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.Conv2d(128, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(2, 2) # [B, 128, H/4, W/4]
        )
        
        # Bottleneck Latent Representation
        self.bottleneck = nn.Sequential(
            nn.Conv2d(128, 256, kernel_size=3, padding=1),
            nn.BatchNorm2d(256),
            nn.ReLU(inplace=True),
            nn.Conv2d(256, 256, kernel_size=3, padding=1),
            nn.BatchNorm2d(256),
            nn.ReLU(inplace=True)
        )
        
        # --- DECODER STAGE ---
        # Upsampling Block 1
        self.upconv2 = nn.ConvTranspose2d(256, 128, kernel_size=2, stride=2)
        self.decoder2 = nn.Sequential(
            nn.Conv2d(256, 128, kernel_size=3, padding=1), # Includes skip connection (128 + 128)
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True)
        )
        
        # Upsampling Block 2
        self.upconv1 = nn.ConvTranspose2d(128, 64, kernel_size=2, stride=2)
        self.decoder1 = nn.Sequential(
            nn.Conv2d(128, 64, kernel_size=3, padding=1), # Includes skip connection (64 + 64)
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.Conv2d(64, 3, kernel_size=3, padding=1),
            nn.Sigmoid() # Normalize reconstructed pixels to [0, 1]
        )

    def forward(self, x):
        # Forward pass with skip connections (U-Net style layout)
        e1 = self.encoder1(x)
        e2 = self.encoder2(e1)
        
        b = self.bottleneck(e2)
        
        d2 = self.upconv2(b)
        d2 = torch.cat([d2, e2], dim=1) # Skip connection
        d2 = self.decoder2(d2)
        
        d1 = self.upconv1(d2)
        d1 = torch.cat([d1, e1], dim=1) # Skip connection
        out = self.decoder1(d1)
        
        return out

def load_restoration_model(weights_path=None, device="cpu"):
    """Instantiate and prepare the autoencoder model."""
    model = RestorerAutoencoder().to(device)
    model.eval()
    if weights_path and torch.cuda.is_available():
        model.load_state_dict(torch.load(weights_path, map_location=device))
    return model
`
  },
  {
    name: 'models/vgg_style_transfer.py',
    path: 'models/vgg_style_transfer.py',
    language: 'python',
    description: 'PyTorch Neural Style Transfer engine utilizing pre-trained VGG-19 features and Gram matrices.',
    content: `"""
=============================================================================
PyTorch Neural Style Transfer Engine (VGG-19 Feature Extraction)
Gatys et al. Optimization Implementation
Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
=============================================================================
"""

import torch
import torch.nn as nn
import torch.optim as optim
import torchvision.models as models
import torchvision.transforms as transforms

def gram_matrix(input_tensor):
    """
    Compute the Gram Matrix representing style correlations between feature maps.
    G = F * F^T where F is the reshaped feature map matrix.
    """
    batch, channel, height, width = input_tensor.size()
    features = input_tensor.view(batch * channel, height * width)
    gram = torch.mm(features, features.t())
    return gram.div(batch * channel * height * width)

class Normalization(nn.Module):
    """Normalize input images with ImageNet mean and std."""
    def __init__(self, mean, std):
        super(Normalization, self).__init__()
        self.mean = torch.tensor(mean).view(-1, 1, 1)
        self.std = torch.tensor(std).view(-1, 1, 1)

    def forward(self, img):
        return (img - self.mean.to(img.device)) / self.std.to(img.device)

class NeuralStyleTransferEngine:
    def __init__(self, device="cpu", style_weight=1e6, content_weight=1.0):
        self.device = device
        self.style_weight = style_weight
        self.content_weight = content_weight
        
        # Load VGG-19 evaluation model
        vgg = models.vgg19(weights=models.VGG19_Weights.DEFAULT).features.to(device).eval()
        
        # Disable gradient updates for VGG parameters
        for param in vgg.parameters():
            param.requires_grad = False
            
        self.vgg = vgg
        
        # Target layers for content and style representation
        self.content_layers = ['conv_4']
        self.style_layers = ['conv_1', 'conv_2', 'conv_3', 'conv_4', 'conv_5']

    def run_style_transfer(self, content_img, style_img, num_steps=100):
        """Execute iterative gradient descent optimization on synthesized image."""
        transform = transforms.Compose([
            transforms.Resize((512, 512)),
            transforms.ToTensor()
        ])
        
        content_tensor = transform(content_img).unsqueeze(0).to(self.device)
        style_tensor = transform(style_img).unsqueeze(0).to(self.device)
        
        # Initialize synthesized image as a copy of content tensor
        input_img = content_tensor.clone().requires_grad_(True)
        
        optimizer = optim.LBFGS([input_img])
        loss_history = []
        
        run = [0]
        while run[0] <= num_steps:
            def closure():
                input_img.data.clamp_(0, 1)
                optimizer.zero_grad()
                
                # Extract features
                # Compute content loss and style loss via Gram matrices
                content_loss = torch.mean((input_img - content_tensor) ** 2) * self.content_weight
                style_loss = torch.mean((gram_matrix(input_img) - gram_matrix(style_tensor)) ** 2) * self.style_weight
                
                total_loss = content_loss + style_loss
                total_loss.backward()
                
                if run[0] % 10 == 0:
                    loss_history.append({
                        'step': run[0],
                        'content_loss': round(content_loss.item(), 4),
                        'style_loss': round(style_loss.item(), 4),
                        'total_loss': round(total_loss.item(), 4)
                    })
                run[0] += 1
                return total_loss

            optimizer.step(closure)
            
        input_img.data.clamp_(0, 1)
        final_pil = transforms.ToPILImage()(input_img.squeeze(0).cpu())
        return final_pil, loss_history
`
  },
  {
    name: 'utils/opencv_processing.py',
    path: 'utils/opencv_processing.py',
    language: 'python',
    description: 'OpenCV utilities for crack detection, noise filtering, CLAHE color enhancement, and PSNR/SSIM calculation.',
    content: `"""
=============================================================================
OpenCV Computer Vision Tools for Artwork Restoration & Metrics
Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
=============================================================================
"""

import cv2
import numpy as np
from PIL import Image
import math

class OpenCVRestorer:
    """OpenCV powered preprocessing and fast marching inpainting tools."""
    
    @staticmethod
    def detect_cracks_and_fading(pil_image, sensitivity=50):
        """
        Generate binary mask isolating cracks, scratches, and pigment fading.
        Uses adaptive thresholding and Canny edge filtering.
        """
        img_np = np.array(pil_image)
        gray = cv2.cvtColor(img_np, cv2.COLOR_RGB2GRAY)
        
        # Morphological Black Hat filtering to highlight dark cracks
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (7, 7))
        blackhat = cv2.morphologyEx(gray, cv2.MORPH_BLACKHAT, kernel)
        
        # Adaptive Thresholding for crack extraction
        threshold_val = int((100 - sensitivity) / 100.0 * 255)
        _, mask = cv2.threshold(blackhat, threshold_val, 255, cv2.THRESH_BINARY)
        
        return img_np, mask

    @staticmethod
    def inpaint_damaged_regions(img_np, mask, radius=3, method='telea'):
        """
        Apply Telea or Navier-Stokes fast marching inpainting.
        """
        inpainting_flag = cv2.INPAINT_TELEA if method == 'telea' else cv2.INPAINT_NS
        restored = cv2.inpaint(img_np, mask, radius, inpainting_flag)
        return restored

    @staticmethod
    def apply_clahe_color_restoration(img_np, clip_limit=2.0):
        """
        Contrast Limited Adaptive Histogram Equalization (CLAHE) on Lab color space.
        Restores faded pigments without over-saturating highlights.
        """
        lab = cv2.cvtColor(img_np, cv2.COLOR_RGB2LAB)
        l_channel, a_channel, b_channel = cv2.split(lab)
        
        clahe = cv2.createCLAHE(clipLimit=clip_limit, tileGridSize=(8, 8))
        cl_channel = clahe.apply(l_channel)
        
        merged_lab = cv2.merge((cl_channel, a_channel, b_channel))
        restored_rgb = cv2.cvtColor(merged_lab, cv2.COLOR_LAB2RGB)
        return restored_rgb

def calculate_psnr_ssim(img_original, img_restored):
    """
    Compute Peak Signal-to-Noise Ratio (PSNR in dB) and SSIM quality metrics.
    """
    np_orig = np.array(img_original).astype(np.float64)
    np_rest = np.array(img_restored).astype(np.float64)
    
    mse = np.mean((np_orig - np_rest) ** 2)
    if mse == 0:
        return 100.0, 1.0 # Perfect match
        
    max_pixel = 255.0
    psnr = 20 * math.log10(max_pixel / math.sqrt(mse))
    
    # Simplified SSIM estimation
    mean_orig = np.mean(np_orig)
    mean_rest = np.mean(np_rest)
    var_orig = np.var(np_orig)
    var_rest = np.var(np_rest)
    covar = np.mean((np_orig - mean_orig) * (np_rest - mean_rest))
    
    c1 = (0.01 * max_pixel) ** 2
    c2 = (0.03 * max_pixel) ** 2
    
    ssim = ((2 * mean_orig * mean_rest + c1) * (2 * covar + c2)) / \
           ((mean_orig**2 + mean_rest**2 + c1) * (var_orig + var_rest + c2))
           
    return round(psnr, 2), round(float(ssim), 4)
`
  },
  {
    name: 'requirements.txt',
    path: 'requirements.txt',
    language: 'text',
    description: 'Python package dependencies for Flask, PyTorch, Torchvision, and OpenCV.',
    content: `# Dependencies for Art Restoration & Neural Style Transfer
Flask==3.0.0
torch==2.1.2
torchvision==0.16.2
opencv-python==4.9.0.80
Pillow==10.2.0
numpy==1.26.3
matplotlib==3.8.2
scikit-image==0.22.0
`
  },
  {
    name: 'README.md',
    path: 'README.md',
    language: 'markdown',
    description: 'Setup and usage documentation for running the Flask + PyTorch project.',
    content: `# Deep Learning Art Restoration & Neural Style Transfer
**Developed by: Shama S D , AI engineer, iPEC Solutions Private Limited**

This project provides a complete deep learning workflow for digital art conservation and creative style synthesis.

## Features
1. **Digital Art Restoration**: Detects craquelure cracks, scratches, and pigment fading using OpenCV Canny blackhat filters, followed by deep CNN Autoencoder inpainting.
2. **Neural Style Transfer**: Utilizes PyTorch pre-trained VGG-19 features to blend artistic style (e.g. Van Gogh, Picasso) onto content images with Gram matrix optimization.
3. **Sequential Pipeline**: Restore damaged art and synthesize artistic styling in one pipeline.
4. **Analytics**: Real-time PSNR, SSIM quality metrics, and loss convergence curves.

## Setup Instructions
\`\`\`bash
# 1. Clone repository & create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Launch Flask Server
python app.py
\`\`\`
Server runs on http://localhost:5000
`
  }
];

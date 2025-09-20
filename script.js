// MEDIATECH - AI Video Generator
// Amazon Bedrock Integration with Drag & Drop Functionality

class MediaTechApp {
  constructor() {
    this.selectedImage = null;
    this.selectedStyle = null;
    this.isGenerating = false;
    this.bedrockClient = null;
    
    this.initializeElements();
    this.initializeBedrock();
    this.bindEvents();
    this.setupDragAndDrop();
  }

  initializeElements() {
    // DOM Elements
    this.uploadZone = document.getElementById('uploadZone');
    this.fileInput = document.getElementById('fileInput');
    this.generateBtn = document.getElementById('generateBtn');
    this.displayContainer = document.getElementById('displayContainer');
    this.uploadPrompt = document.getElementById('uploadPrompt');
    this.videoPreview = document.getElementById('videoPreview');
    this.generatedVideo = document.getElementById('generatedVideo');
    this.loadingSpinner = document.getElementById('loadingSpinner');
    this.downloadBtn = document.getElementById('downloadBtn');
    this.uploadTikTokBtn = document.getElementById('uploadTikTokBtn');
    this.styleOptions = document.querySelectorAll('.style-option');
    this.promptInput = document.getElementById('promptInput');
    
    // Modal elements
    this.loginBtn = document.getElementById('loginBtn');
    this.loginModal = document.getElementById('loginModal');
    this.closeModal = document.getElementById('closeModal');
    this.loginForm = document.getElementById('loginForm');
    this.scheduleModal = document.getElementById('scheduleModal');
    this.closeScheduleModal = document.getElementById('closeScheduleModal');
    this.setDateBtn = document.getElementById('setDateBtn');
    this.scheduleTikTokBtn = document.getElementById('scheduleTikTokBtn');
  }

  initializeBedrock() {
    try {
      this.bedrockClient = new BedrockAPIClient();
      console.log('Bedrock client initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Bedrock client:', error);
      this.showNotification('Failed to initialize AI service. Please refresh the page.', 'error');
    }
  }

  bindEvents() {
    // Upload events
    this.uploadZone.addEventListener('click', () => this.fileInput.click());
    this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
    
    // Generate button
    this.generateBtn.addEventListener('click', () => this.generateVideo());
    
    // Style selection
    this.styleOptions.forEach(option => {
      option.addEventListener('click', () => this.selectStyle(option));
    });
    
    // Download and TikTok buttons
    this.downloadBtn.addEventListener('click', () => this.downloadVideo());
    this.uploadTikTokBtn.addEventListener('click', () => this.showScheduleModal());
    
    // Modal events
    this.loginBtn.addEventListener('click', () => this.showLoginModal());
    this.closeModal.addEventListener('click', () => this.hideLoginModal());
    this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    
    this.closeScheduleModal.addEventListener('click', () => this.hideScheduleModal());
    this.setDateBtn.addEventListener('click', () => this.setScheduleDate());
    this.scheduleTikTokBtn.addEventListener('click', () => this.scheduleUpload());
    
    // Close modals on outside click
    this.loginModal.addEventListener('click', (e) => {
      if (e.target === this.loginModal) this.hideLoginModal();
    });
    this.scheduleModal.addEventListener('click', (e) => {
      if (e.target === this.scheduleModal) this.hideScheduleModal();
    });
  }

  setupDragAndDrop() {
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      this.uploadZone.addEventListener(eventName, this.preventDefaults, false);
      document.body.addEventListener(eventName, this.preventDefaults, false);
    });

    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
      this.uploadZone.addEventListener(eventName, () => this.highlight(), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      this.uploadZone.addEventListener(eventName, () => this.unhighlight(), false);
    });

    // Handle dropped files
    this.uploadZone.addEventListener('drop', (e) => this.handleDrop(e), false);
  }

  preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  highlight() {
    this.uploadZone.classList.add('dragover');
  }

  unhighlight() {
    this.uploadZone.classList.remove('dragover');
  }

  handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
      this.handleFile(file);
    }
  }

  handleFile(file) {
    // Validate file type
    if (!CONFIG.UPLOAD.allowedTypes.includes(file.type)) {
      this.showNotification(CONFIG.ERRORS.invalidFileType, 'error');
      return;
    }

    // Validate file size
    if (file.size > CONFIG.UPLOAD.maxSize) {
      this.showNotification(CONFIG.ERRORS.fileTooLarge, 'error');
      return;
    }

    this.selectedImage = file;
    this.previewImage(file);
    this.updateGenerateButton();
    this.showNotification(CONFIG.SUCCESS.imageUploaded, 'success');
  }

  previewImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      // Create a temporary image element to preview the uploaded image
      const tempImg = new Image();
      tempImg.onload = () => {
        // Create a canvas to show the preview
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 400;
        canvas.height = 225; // 16:9 aspect ratio
        ctx.drawImage(tempImg, 0, 0, canvas.width, canvas.height);
        
        // Show the preview
        this.uploadPrompt.innerHTML = `
          <i class="fas fa-check-circle" style="color: var(--neon-green);"></i>
          <p>Image ready for video generation</p>
          <canvas style="max-width: 100%; height: auto; border-radius: 8px; margin-top: 1rem;"></canvas>
        `;
        this.uploadPrompt.querySelector('canvas').getContext('2d').drawImage(tempImg, 0, 0, 400, 225);
      };
      tempImg.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  selectStyle(option) {
    // Remove previous selection
    this.styleOptions.forEach(opt => opt.classList.remove('selected'));
    
    // Add selection to clicked option
    option.classList.add('selected');
    this.selectedStyle = option.dataset.style;
    
    this.updateGenerateButton();
    
    // Update prompt input with style-specific prompt
    const styleConfig = CONFIG.STYLES[this.selectedStyle];
    if (styleConfig && this.promptInput.value === '') {
      this.promptInput.placeholder = `e.g., ${styleConfig.prompt.split(',')[0]}...`;
    }
    
    this.showNotification(CONFIG.SUCCESS.styleSelected + option.querySelector('.style-title').textContent, 'info');
  }

  updateGenerateButton() {
    const hasImage = this.selectedImage !== null;
    const hasStyle = this.selectedStyle !== null;
    
    this.generateBtn.disabled = !hasImage || !hasStyle || this.isGenerating;
  }

  async generateVideo() {
    if (this.isGenerating) return;

    this.isGenerating = true;
    this.updateGenerateButton();
    
    // Show loading state
    this.videoPreview.style.display = 'none';
    this.uploadPrompt.style.display = 'none';
    this.loadingSpinner.style.display = 'block';

    try {
      // Check if Bedrock client is available
      if (!this.bedrockClient) {
        throw new Error('AI service not available');
      }

      // Convert image to base64 for API
      const base64Image = await this.fileToBase64(this.selectedImage);
      
      // Get style configuration
      const styleConfig = CONFIG.STYLES[this.selectedStyle];
      if (!styleConfig) {
        throw new Error('Invalid style selected');
      }

      // Prepare prompt
      const basePrompt = styleConfig.prompt;
      const additionalPrompt = this.promptInput.value.trim();
      const fullPrompt = additionalPrompt ? `${basePrompt}, ${additionalPrompt}` : basePrompt;

      // Call Amazon Bedrock API for video generation
      const generatedVideoUrl = await this.bedrockClient.generateVideo(
        base64Image, 
        fullPrompt, 
        {
          negativeText: styleConfig.negativePrompt,
          width: CONFIG.GENERATION.defaultWidth,
          height: CONFIG.GENERATION.defaultHeight,
          quality: CONFIG.GENERATION.defaultQuality,
          duration: CONFIG.GENERATION.defaultDuration,
          fps: CONFIG.GENERATION.defaultFps
        }
      );
      
      // Display generated video
      this.generatedVideo.src = generatedVideoUrl;
      this.videoPreview.style.display = 'flex';
      this.loadingSpinner.style.display = 'none';
      
      this.showNotification(CONFIG.SUCCESS.videoGenerated, 'success');
      
    } catch (error) {
      console.error('Generation error:', error);
      this.loadingSpinner.style.display = 'none';
      this.uploadPrompt.style.display = 'block';
      this.showNotification(CONFIG.ERRORS.generationFailed, 'error');
    } finally {
      this.isGenerating = false;
      this.updateGenerateButton();
    }
  }

  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }


  downloadVideo() {
    if (!this.generatedVideo.src) return;

    const link = document.createElement('a');
    link.download = `mediatech-generated-${Date.now()}.mp4`;
    link.href = this.generatedVideo.src;
    link.click();
    
    this.showNotification(CONFIG.SUCCESS.videoDownloaded, 'success');
  }

  showScheduleModal() {
    this.scheduleModal.classList.add('active');
  }

  hideScheduleModal() {
    this.scheduleModal.classList.remove('active');
  }

  setScheduleDate() {
    // In a real implementation, you would open a date/time picker
    // For demo purposes, we'll just show a notification
    this.showNotification('Date picker would open here', 'info');
  }

  scheduleUpload() {
    // In a real implementation, you would integrate with TikTok API
    // For demo purposes, we'll just show a notification
    this.showNotification(CONFIG.SUCCESS.uploadScheduled, 'success');
    this.hideScheduleModal();
  }

  showLoginModal() {
    this.loginModal.classList.add('active');
  }

  hideLoginModal() {
    this.loginModal.classList.remove('active');
  }

  handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('emailInput').value;
    const password = document.getElementById('passwordInput').value;
    
    // In a real implementation, you would authenticate with your backend
    // For demo purposes, we'll just show a notification
    this.showNotification('Login functionality would be implemented here', 'info');
    this.hideLoginModal();
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      color: '#ffffff',
      fontWeight: '500',
      zIndex: '10000',
      maxWidth: '300px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease'
    });

    // Set background color based on type
    const colors = {
      success: 'linear-gradient(45deg, var(--neon-green), var(--neon-cyan))',
      error: 'linear-gradient(45deg, #ff4444, var(--neon-magenta))',
      info: 'linear-gradient(45deg, var(--neon-cyan), var(--neon-blue))',
      warning: 'linear-gradient(45deg, #ffaa00, var(--neon-pink))'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new MediaTechApp();
});

// Add some demo functionality for better UX
document.addEventListener('DOMContentLoaded', () => {
  // Add keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + G to generate video
    if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
      e.preventDefault();
      const generateBtn = document.getElementById('generateBtn');
      if (!generateBtn.disabled) {
        generateBtn.click();
      }
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal.active');
      if (activeModal) {
        activeModal.classList.remove('active');
      }
    }
  });

  // Add smooth scrolling for better UX
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Add loading animation for better perceived performance
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
  
  // Set initial opacity for fade-in effect
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
});

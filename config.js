// Configuration file for MEDIATECH app
// Environment variables and app settings

const CONFIG = {
  // Amazon Bedrock Configuration
  AWS: {
    region: process.env.AWS_REGION || 'us-east-1',
    modelId: process.env.BEDROCK_MODEL_ID || 'amazon.titan-image-generator-v1'
  },

  // File Upload Configuration
  UPLOAD: {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxFiles: 1
  },

  // Video Generation Configuration
  GENERATION: {
    defaultWidth: 1024,
    defaultHeight: 576, // 16:9 aspect ratio for video
    defaultQuality: 'standard', // standard, premium
    defaultDuration: 5, // seconds
    defaultFps: 24,
    maxPromptLength: 500
  },

  // UI Configuration
  UI: {
    animationDuration: 300,
    notificationDuration: 3000,
    loadingTimeout: 30000 // 30 seconds
  },

  // Style Presets for Video Generation
  STYLES: {
    studio: {
      name: 'Studio Shot',
      description: 'Professional studio lighting',
      prompt: 'professional studio lighting, high quality, commercial video, clean background, perfect lighting, smooth camera movement',
      negativePrompt: 'blurry, low quality, amateur, dark lighting, shaky camera, static'
    },
    cozy: {
      name: 'Cozy',
      description: 'Warm, comfortable',
      prompt: 'warm, comfortable atmosphere, soft lighting, inviting, cozy, homey feeling, gentle movement',
      negativePrompt: 'cold, harsh lighting, sterile, uncomfortable, jerky motion'
    },
    minimalist: {
      name: 'Minimalist',
      description: 'Clean, simple aesthetic',
      prompt: 'clean, simple aesthetic, minimal composition, modern, elegant, uncluttered, subtle animation',
      negativePrompt: 'cluttered, busy, complex, messy, too many elements, chaotic movement'
    },
    aesthetic: {
      name: 'Aesthetic',
      description: 'Instagram-worthy beauty',
      prompt: 'instagram-worthy beauty, trendy, visually appealing, artistic, aesthetic, social media ready, cinematic movement',
      negativePrompt: 'boring, plain, unattractive, low quality, unappealing, static'
    }
  },

  // API Endpoints (for backend integration)
  API: {
    baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    endpoints: {
      generate: '/api/generate',
      upload: '/api/upload',
      history: '/api/history'
    }
  },

  // Error Messages
  ERRORS: {
    fileTooLarge: 'File size must be less than 10MB',
    invalidFileType: 'Please select a valid image file (JPEG, PNG, or WebP)',
    generationFailed: 'Failed to generate video. Please try again.',
    networkError: 'Network error. Please check your connection.',
    apiError: 'API error. Please try again later.',
    noImageSelected: 'Please select an image first',
    noStyleSelected: 'Please select a style first'
  },

  // Success Messages
  SUCCESS: {
    imageUploaded: 'Image uploaded successfully!',
    videoGenerated: 'Video generated successfully!',
    videoDownloaded: 'Video downloaded!',
    styleSelected: 'Style selected: ',
    uploadScheduled: 'Upload scheduled for TikTok!'
  }
};

// Make config available globally
window.CONFIG = CONFIG;

// Export for Node.js environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

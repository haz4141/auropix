// Amazon Bedrock API Integration
// This file handles the actual API calls to Amazon Bedrock for video generation

class BedrockAPIClient {
  constructor() {
    // These should be set as environment variables in production
    this.region = 'us-east-1'; // Change to your preferred region
    this.modelId = 'amazon.titan-video-generator-v1'; // Titan Video Generator model
    this.endpoint = `https://bedrock-runtime.${this.region}.amazonaws.com`;
    
    // Initialize AWS SDK (you'll need to include AWS SDK in your HTML)
    this.initializeAWS();
  }

  initializeAWS() {
    // Check if AWS SDK is loaded
    if (typeof AWS === 'undefined') {
      console.error('AWS SDK not loaded. Please include AWS SDK in your HTML.');
      return;
    }

    // Configure AWS
    AWS.config.update({
      region: this.region,
      // In production, use IAM roles or environment variables
      // credentials: new AWS.Credentials(accessKeyId, secretAccessKey)
    });

    this.bedrockRuntime = new AWS.BedrockRuntime();
  }

  async generateVideo(base64Image, prompt, options = {}) {
    try {
      // Validate inputs
      if (!base64Image || !prompt) {
        throw new Error('Base64 image and prompt are required');
      }

      // Remove data URL prefix if present
      const base64Data = base64Image.includes(',') 
        ? base64Image.split(',')[1] 
        : base64Image;

      // Prepare the request payload for video generation
      const requestBody = {
        taskType: 'VIDEO_GENERATION',
        videoGenerationParams: {
          text: prompt,
          negativeText: options.negativeText || 'blurry, low quality, distorted, watermark, text, static',
          images: [base64Data]
        },
        videoGenerationConfig: {
          numberOfVideos: 1,
          quality: options.quality || 'standard',
          width: options.width || 1024,
          height: options.height || 576, // 16:9 aspect ratio for video
          duration: options.duration || 5, // 5 seconds default
          fps: options.fps || 24,
          seed: options.seed || Math.floor(Math.random() * 1000000)
        }
      };

      // Make API call
      const params = {
        modelId: this.modelId,
        body: JSON.stringify(requestBody),
        contentType: 'application/json'
      };

      console.log('Calling Bedrock Video API...', params);
      
      const response = await this.bedrockRuntime.invokeModel(params).promise();
      const result = JSON.parse(response.body.toString());

      if (result.error) {
        throw new Error(result.error.message || 'API returned an error');
      }

      if (!result.videos || result.videos.length === 0) {
        throw new Error('No videos generated');
      }

      // Return the first generated video as data URL
      const generatedVideoBase64 = result.videos[0];
      return `data:video/mp4;base64,${generatedVideoBase64}`;

    } catch (error) {
      console.error('Bedrock Video API Error:', error);
      throw new Error(`Video generation failed: ${error.message}`);
    }
  }

  async generateVideoFromText(prompt, options = {}) {
    try {
      // For text-to-video generation (without base image)
      const requestBody = {
        taskType: 'TEXT_VIDEO',
        textToVideoParams: {
          text: prompt,
          negativeText: options.negativeText || 'blurry, low quality, distorted, watermark, text, static'
        },
        videoGenerationConfig: {
          numberOfVideos: 1,
          quality: options.quality || 'standard',
          width: options.width || 1024,
          height: options.height || 576, // 16:9 aspect ratio
          duration: options.duration || 5, // 5 seconds default
          fps: options.fps || 24,
          seed: options.seed || Math.floor(Math.random() * 1000000)
        }
      };

      const params = {
        modelId: this.modelId,
        body: JSON.stringify(requestBody),
        contentType: 'application/json'
      };

      const response = await this.bedrockRuntime.invokeModel(params).promise();
      const result = JSON.parse(response.body.toString());

      if (result.error) {
        throw new Error(result.error.message || 'API returned an error');
      }

      if (!result.videos || result.videos.length === 0) {
        throw new Error('No videos generated');
      }

      const generatedVideoBase64 = result.videos[0];
      return `data:video/mp4;base64,${generatedVideoBase64}`;

    } catch (error) {
      console.error('Bedrock Video API Error:', error);
      throw new Error(`Text-to-video generation failed: ${error.message}`);
    }
  }

  // Utility method to validate API credentials
  async validateCredentials() {
    try {
      // Simple API call to check if credentials work
      const testParams = {
        modelId: this.modelId,
        body: JSON.stringify({
          taskType: 'TEXT_VIDEO',
          textToVideoParams: {
            text: 'test'
          }
        }),
        contentType: 'application/json'
      };

      await this.bedrockRuntime.invokeModel(testParams).promise();
      return true;
    } catch (error) {
      console.error('Credential validation failed:', error);
      return false;
    }
  }

  // Get available models
  async getAvailableModels() {
    try {
      const bedrock = new AWS.Bedrock();
      const response = await bedrock.listFoundationModels().promise();
      
      return response.modelSummaries
        .filter(model => model.modelId.includes('titan-video'))
        .map(model => ({
          id: model.modelId,
          name: model.modelName,
          provider: model.providerName
        }));
    } catch (error) {
      console.error('Error fetching models:', error);
      return [];
    }
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BedrockAPIClient;
}

// Make available globally
window.BedrockAPIClient = BedrockAPIClient;

# MEDIATECH - AI Video Generator

A modern, responsive web application for AI-powered video generation using Amazon Bedrock. Features a sleek black and neon color theme with drag & drop functionality.

![MEDIATECH Preview](https://via.placeholder.com/800x400/000000/00ffff?text=MEDIATECH+AI+Video+Generator)

## ✨ Features

- 🎬 **AI Video Generation** - Powered by Amazon Bedrock Titan Video Generator
- 🖱️ **Drag & Drop Interface** - Intuitive file upload with visual feedback
- 🎭 **Style Presets** - Studio, Cozy, Minimalist, and Aesthetic styles
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🌟 **Neon Theme** - Black background with vibrant neon accents
- ⚡ **Real-time Feedback** - Loading animations and progress indicators
- 💾 **Download & Share** - Export generated videos and schedule TikTok uploads
- 🔐 **User Authentication** - Login system with TikTok integration

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- AWS Account with Bedrock access
- Amazon Bedrock Titan Video Generator model enabled

### Installation

1. **Clone or download the project files**
   ```bash
   git clone <repository-url>
   cd hackaton
   ```

2. **Set up AWS Credentials**
   
   You have several options for AWS authentication:

   **Option A: Environment Variables (Recommended for development)**
   ```bash
   export AWS_ACCESS_KEY_ID=your_access_key_here
   export AWS_SECRET_ACCESS_KEY=your_secret_key_here
   export AWS_REGION=us-east-1
   ```

   **Option B: AWS CLI Configuration**
   ```bash
   aws configure
   ```

   **Option C: IAM Roles (Recommended for production)**
   - Attach an IAM role with Bedrock permissions to your EC2 instance or Lambda function

3. **Configure Bedrock Access**
   
   Ensure your AWS account has access to Amazon Bedrock:
   - Go to AWS Bedrock console
   - Enable the Titan Video Generator model
   - Request access if needed (may take a few minutes to hours)

4. **Open the Application**
   ```bash
   # Simple HTTP server (Python 3)
   python -m http.server 8000
   
   # Or using Node.js
   npx serve .
   
   # Or just open index.html in your browser
   ```

5. **Visit the Application**
   Open your browser and go to `http://localhost:8000`

## 🛠️ Configuration

### Environment Variables

Create a `.env` file (optional for development):

```env
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=amazon.titan-video-generator-v1
```

### Customization

Edit `config.js` to modify:
- Video generation settings (resolution, quality, duration, fps)
- Style presets and prompts
- File upload limits
- UI configuration

## 📖 Usage

### Basic Workflow

1. **Upload Image**: Drag & drop or click to upload an image (JPEG, PNG, WebP)
2. **Select Style**: Choose from Studio, Cozy, Minimalist, or Aesthetic styles
3. **Add Prompt**: Optionally add additional text prompts for video customization
4. **Generate**: Click the generate button to create your AI video
5. **Download**: Save the generated video or schedule for TikTok upload

### Keyboard Shortcuts

- `Ctrl/Cmd + G` - Generate video
- `Escape` - Close modals

### Supported File Formats

- **Input**: JPEG, PNG, WebP (max 10MB)
- **Output**: MP4 video format (5 seconds, 24fps, 1024x576)

## 🎨 Style Presets

| Style | Description | Best For |
|-------|-------------|----------|
| **Studio Shot** | Professional studio lighting, smooth camera movement | Product videos, professional content |
| **Cozy** | Warm, comfortable atmosphere, gentle movement | Lifestyle videos, home decor |
| **Minimalist** | Clean, simple aesthetic, subtle animation | Modern design, architecture |
| **Aesthetic** | Instagram-worthy beauty, cinematic movement | Social media, artistic content |

## 🔧 Technical Details

### Architecture

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **AI Service**: Amazon Bedrock Titan Video Generator
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome
- **Fonts**: Inter (Google Fonts)

### File Structure

```
hackaton/
├── index.html          # Main application file
├── styles.css          # CSS styling with neon theme
├── script.js           # Main application logic
├── bedrock-api.js      # Amazon Bedrock API integration
├── config.js           # Configuration and settings
├── .cursorrules        # Cursor AI assistant rules
└── README.md           # This file
```

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔐 Security Considerations

### AWS Credentials

- **Never** commit AWS credentials to version control
- Use environment variables or IAM roles in production
- Rotate access keys regularly
- Follow AWS security best practices

### File Upload Security

- File type validation (client and server-side)
- File size limits (10MB max)
- Input sanitization for prompts

## 🚀 Deployment

### Static Hosting (Recommended)

Deploy to any static hosting service:

- **Netlify**: Drag & drop the folder
- **Vercel**: Connect your GitHub repository
- **AWS S3 + CloudFront**: For AWS-native deployment
- **GitHub Pages**: Free hosting for public repositories

### Production Considerations

1. **Environment Variables**: Set up proper AWS credentials
2. **CORS Configuration**: Configure for your domain
3. **Rate Limiting**: Implement API rate limiting
4. **Error Monitoring**: Add error tracking (Sentry, etc.)
5. **Analytics**: Add usage analytics if needed

## 🐛 Troubleshooting

### Common Issues

**"Failed to initialize AI service"**
- Check AWS credentials are set correctly
- Verify Bedrock model access in AWS console
- Ensure internet connection is working

**"Video generation failed"**
- Check AWS Bedrock service status
- Verify your account has sufficient permissions
- Try with a smaller image file

**"File upload failed"**
- Check file size (must be < 10MB)
- Verify file format (JPEG, PNG, WebP only)
- Try refreshing the page

### Debug Mode

Open browser developer tools (F12) to see detailed error messages and API responses.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Amazon Bedrock for AI video generation
- Font Awesome for icons
- Google Fonts for typography
- AWS SDK for JavaScript

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review AWS Bedrock documentation

---

**Made with ❤️ for the hackathon**

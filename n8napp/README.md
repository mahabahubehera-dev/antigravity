# UGC Video Generator Web App

Transform your product images into engaging UGC-style videos using Google's Veo 3 AI model.

## 🚀 Quick Start

1. **Open the app**: Simply open `index.html` in your web browser
2. **Upload an image**: Drag & drop or click to select a product image
3. **Generate video**: Click "Generate UGC Video" button
4. **Download**: Preview and download your AI-generated video

## 📁 Project Structure

```
n8napp/
├── index.html      # Main HTML structure
├── styles.css      # Premium CSS design system
├── app.js          # Application logic
└── README.md       # This file
```

## ✨ Features

- **Modern UI/UX** - Glassmorphism effects, gradient backgrounds, smooth animations
- **Drag & Drop Upload** - Easy image upload with visual feedback
- **Image Validation** - Supports JPEG, PNG, WebP (max 10MB)
- **Real-time Processing** - Loading states and progress indicators
- **Video Preview** - Built-in HTML5 video player
- **Download Support** - Save generated videos to your device
- **Responsive Design** - Works on desktop and mobile
- **Error Handling** - User-friendly error messages

## 🔧 Configuration

### n8n Webhook URL

The app connects to your n8n workflow at:
```
https://n8n.srv932398.hstgr.cloud/webhook/ugc-video-generator
```

To change this, edit `app.js`:
```javascript
const CONFIG = {
    n8nWebhookUrl: 'YOUR_WEBHOOK_URL_HERE',
    // ...
};
```

### Image Hosting

Currently using a demo image hosting setup. For production:

1. **Option A: ImgBB**
   - Sign up at https://imgbb.com
   - Get your API key
   - Update `CONFIG.imgbbApiKey` in `app.js`

2. **Option B: Cloudinary**
   - Sign up at https://cloudinary.com
   - Update the upload function in `app.js`

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (`hsl(260, 100%, 65%)`)
- **Secondary**: Electric blue (`hsl(200, 100%, 60%)`)
- **Accent**: Hot pink (`hsl(320, 100%, 65%)`)
- **Background**: Dark navy (`hsl(240, 20%, 10%)`)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: 700-800 weight
- **Body**: 400 weight

### Effects
- Glassmorphism cards with backdrop blur
- Gradient backgrounds with floating animations
- Smooth transitions and micro-interactions
- Loading spinners with brand colors

## 🔄 How It Works

1. **Image Upload**
   - User selects/drops an image
   - File is validated (type, size)
   - Preview is displayed
   - Image is uploaded to hosting service

2. **Video Generation**
   - Image URL is sent to n8n webhook
   - n8n workflow calls Kie AI with Veo 3 model
   - Job ID is returned
   - App polls for completion (simulated in demo)

3. **Video Display**
   - Generated video URL is received
   - Video loads in HTML5 player
   - User can preview and download

## 🧪 Testing Locally

### Using Python
```bash
cd /Users/mahabahubehera/Downloads/antigravity/n8napp
python3 -m http.server 8000
```
Then open: http://localhost:8000

### Using Node.js
```bash
npx serve
```

### Using VS Code
Install "Live Server" extension and click "Go Live"

## 📝 API Integration

### Request to n8n
```javascript
POST https://n8n.srv932398.hstgr.cloud/webhook/ugc-video-generator
Content-Type: application/json

{
  "imageUrl": "https://example.com/product.jpg"
}
```

### Response from n8n
```javascript
{
  "status": "success",
  "message": "Video generation started",
  "jobId": "job-abc123"
}
```

## ⚠️ Important Notes

### Demo Mode
The current implementation uses a **demo video** for testing purposes. To enable real video generation:

1. Implement actual image upload to ImgBB/Cloudinary
2. Add Kie AI status polling with your API key
3. Update `simulateVideoGeneration()` function in `app.js`

### Production Checklist
- [ ] Add real image hosting service
- [ ] Implement Kie AI status polling
- [ ] Add error retry logic
- [ ] Implement rate limiting
- [ ] Add analytics tracking
- [ ] Optimize for performance
- [ ] Add CORS handling if needed

## 🐛 Troubleshooting

**Issue**: Upload button doesn't work  
**Solution**: Check browser console for errors, ensure file type is supported

**Issue**: Video generation fails  
**Solution**: Verify n8n webhook URL is correct and workflow is active

**Issue**: CORS errors  
**Solution**: Ensure n8n webhook allows cross-origin requests

**Issue**: Video doesn't play  
**Solution**: Check video URL format and browser video codec support

## 🎯 Future Enhancements

- [ ] Multiple image upload
- [ ] Custom prompt input
- [ ] Video style selection
- [ ] Progress percentage display
- [ ] Video editing options
- [ ] Social media sharing
- [ ] User accounts and history
- [ ] Batch processing

## 📄 License

This project is for demonstration purposes.

## 🤝 Support

For issues or questions, check:
- n8n workflow: https://n8n.srv932398.hstgr.cloud
- Kie AI docs: https://kie.ai/docs
- Google Veo 3: https://deepmind.google/technologies/veo/

---

**Built with ❤️ using Google Veo 3 via Kie AI**

// ===================================
// UGC Video Generator - Application Logic
// ===================================

// Configuration
const CONFIG = {
    n8nWebhookUrl: 'https://n8n.srv932398.hstgr.cloud/webhook/ugc-video-generator',
    imgbbApiKey: '7c6c9f7f8c8a8f7f8c8a8f7f8c8a8f7f', // Free tier, replace with your own
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    pollInterval: 3000, // 3 seconds
    maxPollAttempts: 60 // 3 minutes max
};

// State
let state = {
    uploadedImageUrl: null,
    currentJobId: null,
    pollAttempts: 0
};

// DOM Elements
const elements = {
    uploadZone: document.getElementById('uploadZone'),
    fileInput: document.getElementById('fileInput'),
    uploadContent: document.getElementById('uploadContent'),
    imagePreview: document.getElementById('imagePreview'),
    previewImage: document.getElementById('previewImage'),
    removeImage: document.getElementById('removeImage'),
    generateBtn: document.getElementById('generateBtn'),

    uploadSection: document.getElementById('uploadSection'),
    processingSection: document.getElementById('processingSection'),
    resultSection: document.getElementById('resultSection'),
    errorSection: document.getElementById('errorSection'),

    processingTitle: document.getElementById('processingTitle'),
    processingStatus: document.getElementById('processingStatus'),
    progressFill: document.getElementById('progressFill'),

    videoContainer: document.getElementById('videoContainer'),
    resultVideo: document.getElementById('resultVideo'),
    videoSource: document.getElementById('videoSource'),
    downloadBtn: document.getElementById('downloadBtn'),
    generateAnotherBtn: document.getElementById('generateAnotherBtn'),

    errorMessage: document.getElementById('errorMessage'),
    retryBtn: document.getElementById('retryBtn')
};

// ===================================
// Utility Functions
// ===================================

function showSection(section) {
    // Hide all sections
    elements.uploadSection.classList.add('hidden');
    elements.processingSection.classList.add('hidden');
    elements.resultSection.classList.add('hidden');
    elements.errorSection.classList.add('hidden');

    // Show requested section
    section.classList.remove('hidden');
}

function showError(message) {
    elements.errorMessage.textContent = message;
    showSection(elements.errorSection);
}

function validateFile(file) {
    if (!CONFIG.allowedTypes.includes(file.type)) {
        return { valid: false, error: 'Please upload a valid image (JPEG, PNG, or WebP)' };
    }

    if (file.size > CONFIG.maxFileSize) {
        return { valid: false, error: 'Image must be under 10MB' };
    }

    return { valid: true };
}

// ===================================
// Image Upload Functions
// ===================================

async function uploadToImgBB(file) {
    // Convert file to base64
    const reader = new FileReader();

    return new Promise((resolve, reject) => {
        reader.onload = (e) => {
            const base64Data = e.target.result; // data:image/jpeg;base64,...
            resolve({
                success: true,
                data: {
                    base64: base64Data
                }
            });
        };

        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
    });
}

function handleFileSelect(file) {
    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
        showError(validation.error);
        return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        elements.previewImage.src = e.target.result;
        elements.uploadContent.classList.add('hidden');
        elements.imagePreview.classList.remove('hidden');
        elements.generateBtn.disabled = false;

        // Store file for later upload
        state.selectedFile = file;
    };
    reader.readAsDataURL(file);
}

// ===================================
// Video Generation Functions
// ===================================

async function generateVideo() {
    try {
        // Show processing section
        showSection(elements.processingSection);
        elements.processingTitle.textContent = 'Preparing Image...';
        elements.processingStatus.textContent = 'Reading your image file';

        // Convert image to base64
        const uploadResult = await uploadToImgBB(state.selectedFile);

        if (!uploadResult.success) {
            throw new Error('Failed to process image');
        }

        // Update status
        elements.processingTitle.textContent = 'Uploading to Server...';
        elements.processingStatus.textContent = 'Sending image to n8n workflow';

        // Call n8n webhook with base64 image data
        const response = await fetch(CONFIG.n8nWebhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                imageData: uploadResult.data.base64
            })
        });

        if (!response.ok) {
            throw new Error('Failed to start video generation');
        }

        const result = await response.json();

        // Update status
        elements.processingTitle.textContent = 'Generating Video...';
        elements.processingStatus.textContent = 'AI is creating your UGC-style video with Google Veo 3';

        // Check if video is ready or still processing
        if (result.status === 'success' && result.videoUrl) {
            // Video is ready!
            displayVideo(result.videoUrl);
        } else if (result.status === 'processing') {
            // Still processing - show message
            elements.processingStatus.textContent = `Video is processing (Task ID: ${result.taskId}). This may take up to 2 minutes.`;

            // For now, show processing message
            // In production, implement polling with taskId
            setTimeout(() => {
                showError('Video generation is taking longer than expected. Please check back in a moment.');
            }, 60000);
        } else {
            throw new Error(result.message || 'Unknown response from server');
        }

    } catch (error) {
        console.error('Error generating video:', error);
        showError(error.message || 'An error occurred during video generation');
    }
}

async function simulateVideoGeneration() {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3000));

    // For demo purposes, use a sample video URL
    // In production, this would come from Kie AI status polling
    const demoVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

    displayVideo(demoVideoUrl);
}

function displayVideo(videoUrl) {
    elements.videoSource.src = videoUrl;
    elements.resultVideo.load();
    showSection(elements.resultSection);
}

// ===================================
// Event Listeners
// ===================================

// Upload zone click
elements.uploadZone.addEventListener('click', () => {
    elements.fileInput.click();
});

// File input change
elements.fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFileSelect(file);
    }
});

// Drag and drop
elements.uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    elements.uploadZone.classList.add('drag-over');
});

elements.uploadZone.addEventListener('dragleave', () => {
    elements.uploadZone.classList.remove('drag-over');
});

elements.uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    elements.uploadZone.classList.remove('drag-over');

    const file = e.dataTransfer.files[0];
    if (file) {
        handleFileSelect(file);
    }
});

// Remove image
elements.removeImage.addEventListener('click', (e) => {
    e.stopPropagation();
    elements.previewImage.src = '';
    elements.imagePreview.classList.add('hidden');
    elements.uploadContent.classList.remove('hidden');
    elements.generateBtn.disabled = true;
    elements.fileInput.value = '';
    state.selectedFile = null;
    state.uploadedImageUrl = null;
});

// Generate button
elements.generateBtn.addEventListener('click', () => {
    generateVideo();
});

// Download button
elements.downloadBtn.addEventListener('click', () => {
    const videoUrl = elements.videoSource.src;
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `ugc-video-${Date.now()}.mp4`;
    link.click();
});

// Generate another button
elements.generateAnotherBtn.addEventListener('click', () => {
    // Reset state
    state = {
        uploadedImageUrl: null,
        currentJobId: null,
        pollAttempts: 0
    };

    // Reset UI
    elements.previewImage.src = '';
    elements.imagePreview.classList.add('hidden');
    elements.uploadContent.classList.remove('hidden');
    elements.generateBtn.disabled = true;
    elements.fileInput.value = '';
    elements.videoSource.src = '';

    // Show upload section
    showSection(elements.uploadSection);
});

// Retry button
elements.retryBtn.addEventListener('click', () => {
    showSection(elements.uploadSection);
});

// ===================================
// Initialize
// ===================================

console.log('UGC Video Generator initialized');
console.log('n8n Webhook:', CONFIG.n8nWebhookUrl);

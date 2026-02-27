# UGC Video Generator - Workflow with Polling Loop

## ✅ Updated: Automatic Polling Until Video Ready

### New Flow with Loop

```
Webhook
  ↓
Clean Base64
  ↓
Upload to ImgBB
  ↓
Generate Veo3 Video
  ↓
Wait (30s) ←──────────┐
  ↓                    │
Check Video Status     │
  ↓                    │
Video Ready?           │
  ├─ Success (flag=1) → Format Response → Respond Success
  └─ Not Ready        → Video Failed?
                          ├─ Failed (flag=2) → Respond Failed
                          └─ Processing (flag=0) → Loop Back ──┘
```

### How the Loop Works

1. **First Check:** After 30 seconds, check video status
2. **If Ready (successFlag = 1):** Return video URL ✅
3. **If Failed (successFlag = 2):** Return error message ❌
4. **If Processing (successFlag = 0):** Loop back to Wait node 🔄
5. **Repeat** until video is ready or fails

### Benefits

✅ **Always returns video URL** - No more "processing" responses  
✅ **Handles long generations** - Keeps polling for 2+ minutes  
✅ **Error detection** - Stops if video generation fails  
✅ **Efficient polling** - 30-second intervals

### Response Examples

#### Success (After 90 seconds)
```json
{
  "status": "success",
  "message": "Video generated successfully",
  "videoUrl": "https://d1okzptojspljx.cloudfront.net/.../video.mp4",
  "imageUrl": "https://i.ibb.co/abc123/image.jpg",
  "taskId": "veo3_...",
  "successFlag": 1
}
```

#### Failed
```json
{
  "status": "failed",
  "message": "Video generation failed. Please try again with a different image.",
  "taskId": "veo3_...",
  "successFlag": 2
}
```

### Import Instructions

1. Delete old workflow in n8n
2. Import: `ugc-video-generator-veo3-workflow.json`
3. Verify credentials (ImgBB + Kie)
4. Activate workflow
5. Test with web app!

### Notes

- Wait time reduced to **30 seconds** per loop
- Total max time: ~5 minutes (10 loops)
- Uses less webhook wait time
- More reliable for slow video generation

---

**Status:** ✅ Ready to Import  
**Feature:** Automatic polling loop until video ready

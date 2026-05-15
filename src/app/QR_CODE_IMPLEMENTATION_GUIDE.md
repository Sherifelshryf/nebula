# QR Code Implementation Guide

## Overview
Your ISS History Game now has complete QR code functionality that allows players to scan physical cards and access questions directly on your website. Here's how it works:

## How QR Code Scanning Works

### 1. **QR Code Generation (Admin)**
- Admins can access the QR Code Generator from the Question Management page
- Each question has a unique QR code that contains a URL like: `https://yoursite.com?qr=2024-1`
- QR codes can be downloaded as PNG images for printing on physical cards
- Each QR code links to a specific question with its educational NASA video

### 2. **Physical Card Setup**
- Print the generated QR codes on sticker paper
- Attach them to the back of physical game cards
- Each card represents a different aspect of ISS history
- Distribute 4 cards per player/team

### 3. **Player Experience**
1. **Scan QR Code**: Players use their smartphone camera to scan the QR code on a card
2. **Auto-Navigation**: The QR code URL automatically opens the website and navigates to the specific question
3. **Watch Video**: Players watch the educational NASA video related to the question
4. **Answer Question**: After the video, they answer a multiple-choice question
5. **Get Feedback**: Immediate results with explanations and NASA source links

### 4. **Technical Implementation**

#### URL Parameter Detection
```typescript
// App.tsx automatically detects QR parameters
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const qrQuestionId = urlParams.get('qr');
  
  if (qrQuestionId) {
    setCurrentQuestionId(qrQuestionId);
    setCurrentScreen('question-viewer');
    // Clear URL to avoid confusion
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}, []);
```

#### QR Code URL Format
- **Format**: `https://yourwebsite.com?qr=QUESTION_ID`
- **Example**: `https://yourwebsite.com?qr=2024-1`
- **Question IDs**: Follow pattern `YEAR-NUMBER` (e.g., 2024-1, 2024-2, etc.)

## User Interface Components

### 1. **QR Code Generator** (`/components/QRCodeGenerator.tsx`)
- Generates QR codes for all questions
- Download functionality for printing
- URL customization for your domain
- Preview of each QR code with question details

### 2. **Question Viewer** (`/components/QuestionViewer.tsx`)
- Displays NASA educational videos
- Interactive multiple-choice questions
- Real-time feedback and explanations
- NASA source links for further learning

### 3. **QR Scan Instructions** (`/components/QRScanInstructions.tsx`)
- Step-by-step guide for players
- Game rules and objectives
- Tips for success

## Game Flow

```
Physical Card → QR Code Scan → Website Opens → 
Video Plays → Question Appears → Answer Selected → 
Results Shown → Back to Game
```

## Admin Workflow

1. **Access Admin Panel**: Login with admin password
2. **Manage Questions**: Edit/create questions with video URLs
3. **Generate QR Codes**: Use QR Generator to create codes for printing
4. **Print Cards**: Download PNG files and print on physical cards
5. **Event Setup**: Distribute cards to players at events

## Player Workflow

1. **Get Cards**: Receive 4 physical cards from organizer
2. **Scan QR**: Use smartphone to scan QR code on card back
3. **Learn**: Watch NASA educational video
4. **Answer**: Complete multiple-choice question
5. **Win**: Answer all 4 cards correctly to become "ISS Expert"

## Sample Questions Available

The system includes sample questions for 2024:
- **Card 1**: ISS Primary Purpose
- **Card 2**: ISS Crew Capacity
- **Card 3**: Cupola Module Function
- **Card 4**: ISS Orbital Speed

Each question includes:
- Educational NASA video
- Multiple-choice options
- Detailed explanations
- Official NASA source links

## Event Setup Tips

### For Touch Screen Demonstrations:
- QR codes work perfectly on touch screens
- Players can scan directly from the demonstration screen
- No physical cards needed for digital demos

### For Physical Events:
- Print QR codes on durable sticker paper
- Test each QR code before the event
- Ensure strong WiFi for smooth video playback
- Have backup internet connection if possible

## Technical Requirements

### For the Website:
- Responsive design works on all smartphones
- No special QR scanning app required
- Uses standard smartphone cameras
- Handles URL parameters automatically

### For QR Code Generation:
- Uses QR Server API for reliable code generation
- 300x300 pixel resolution for optimal scanning
- Error correction for damaged codes
- Works with any QR code reader

## Customization Options

### Domain Configuration:
- Update base URL in QR Generator for your domain
- Test QR codes with your actual website URL
- Consider using a custom short domain for cleaner URLs

### Question Management:
- Add more questions for different years
- Include more NASA video content
- Customize scoring and achievements
- Add difficulty levels

## Troubleshooting

### Common Issues:
1. **QR Code Won't Scan**: Ensure good lighting and steady camera
2. **Video Won't Load**: Check internet connection
3. **Question Not Found**: Verify QR code URL is correct
4. **Login Required**: QR codes work without login for questions

### Admin Issues:
1. **Can't Generate QR**: Must be logged in as admin
2. **Questions Not Saving**: Check admin permissions
3. **Downloads Not Working**: Browser popup blocker may interfere

## Future Enhancements

Potential additions you could implement:
- Progress tracking across multiple sessions
- Team collaboration features
- Additional video content from NASA
- Integration with NASA APIs for real-time data
- Leaderboard for events
- Achievement badges for different knowledge areas

This implementation provides a seamless bridge between physical card games and digital educational content, perfect for NASA Space Apps Challenge events and educational demonstrations!
# 📝 Work Log Voice Assistant

A powerful Chrome/Edge browser extension that converts your speech into formatted text for easy work log submission. Simply speak your work log, and the extension will transcribe it with smart formatting options.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Features

- 🎤 **Real-time Speech Recognition** - Start speaking and see your text appear instantly
- 📋 **One-Click Copy** - Copy your transcribed text with a single click
- 💾 **Save to File** - Download your work log as a text file
- 🗑️ **Clear Text** - Quickly clear and start over
- 📊 **Live Statistics** - Track word and character count in real-time

### Smart Formatting Options

- 🔤 **Auto-Capitalize** - Automatically capitalize the start of sentences
- 🕐 **Add Timestamp** - Include current date and time in your work log
- • **Bullet Points** - Format your log as bullet points for better readability

### Additional Features

- ⌨️ **Keyboard Shortcuts** - Ctrl/Cmd + Space to toggle recording
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 🔄 **Continuous Recording** - Keep recording until you stop
- ⚡ **Fast & Local** - All processing happens locally in your browser
- 🔒 **Private** - No data sent to external servers

## 🚀 Installation

### For Chrome/Edge/Brave

1. **Download or Clone this repository**

   ```bash
   git clone https://github.com/yourusername/work-log-voice-assistant.git
   cd work-log-voice-assistant
   ```

2. **Open Chrome Extensions Page**

   - Open Chrome/Edge
   - Navigate to `chrome://extensions/` (or `edge://extensions/` for Edge)
   - Or click the puzzle icon → "Manage Extensions"

3. **Enable Developer Mode**

   - Toggle the "Developer mode" switch in the top right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the `speech-to-text` folder
   - The extension icon should appear in your toolbar!

## 🎯 How to Use

### Basic Usage

1. **Click the extension icon** in your browser toolbar
2. **Click "Start Recording"** button (or press Ctrl/Cmd + Space)
3. **Speak your work log** clearly into your microphone
4. **Watch the text appear** in real-time
5. **Click "Stop Recording"** when done
6. **Click "Copy Text"** to copy to clipboard
7. **Paste** into your work log system

### Voice Commands

While speaking, you can say:

- "**new line**" - to create a line break
- "**period**" - to add punctuation if not automatically detected

### Formatting Options

Toggle these options before or after recording:

- ✅ **Auto-capitalize sentences** - Makes your text professional
- ✅ **Add timestamp** - Includes date and time at the top
- ✅ **Format as bullet points** - Creates bullet list automatically

### Keyboard Shortcuts

- `Ctrl/Cmd + Space` - Start/Stop recording
- `Ctrl/Cmd + C` - Copy text (when text is available)

## 🛠️ Technical Details

### Technologies Used

- **Web Speech API** (webkitSpeechRecognition)
- **Vanilla JavaScript** - No frameworks needed
- **HTML5 & CSS3** - Modern web standards
- **Chrome Extension Manifest V3** - Latest extension format

### Browser Support

- ✅ Chrome 25+
- ✅ Edge 79+
- ✅ Brave
- ✅ Opera 27+
- ❌ Firefox (Web Speech API not fully supported)
- ❌ Safari (Limited support)

### Permissions

This extension requires:

- **Microphone access** - To capture your voice (requested at runtime)
- **No special permissions in manifest** - Maximum privacy!

## 📁 Project Structure

```
speech-to-text/
├── manifest.json          # Extension configuration
├── popup.html            # Main UI
├── popup.css             # Styling
├── popup.js              # Core functionality
├── icons/                # Extension icons
│   ├── icon16.svg
│   ├── icon48.svg
│   └── icon128.svg
└── README.md             # Documentation
```

## 🎨 Customization

### Change Colors

Edit `popup.css` and modify the gradient colors:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Language

Edit `popup.js` and modify the language setting:

```javascript
recognition.lang = "en-US"; // Change to 'es-ES', 'fr-FR', etc.
```

### Modify Formatting

The `formatText()` function in `popup.js` handles all text formatting.

## ⚠️ Troubleshooting

### Microphone Not Working

1. Check browser permissions: Click the 🔒 lock icon in the address bar
2. Ensure microphone is connected and working
3. Try closing and reopening the extension popup

### Recording Stops Automatically

- This is normal if there's silence for too long
- The extension will auto-restart recording if you're still in recording mode
- Just continue speaking

### Text Not Formatting Correctly

- Toggle the formatting options off and on
- The text will reformat automatically

### Extension Not Loading

1. Make sure Developer Mode is enabled
2. Check for errors in `chrome://extensions/`
3. Try removing and reloading the extension

## 🔮 Future Enhancements

Potential features for future versions:

- [ ] Multiple language support with language selector
- [ ] Custom punctuation commands
- [ ] Text editing capabilities
- [ ] History of previous work logs
- [ ] Export to different formats (PDF, Word)
- [ ] Integration with popular work log systems
- [ ] Custom templates for work logs
- [ ] Dark mode theme

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - feel free to use it for personal or commercial projects!

## 🙏 Acknowledgments

- Built with the Web Speech API
- Inspired by the need for faster work log submission
- Icons created with SVG

## 📞 Support

If you encounter any issues or have questions:

1. Check the Troubleshooting section above
2. Open an issue on GitHub
3. Make sure your browser supports Web Speech API

---

**Made with ❤️ for productivity enthusiasts**

_Happy logging! 🚀_

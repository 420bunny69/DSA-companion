# DSA Hint Companion

A Chrome extension that provides intelligent hints for LeetCode problems using AI-powered assistance. Get algorithmic guidance, data structure recommendations, edge case identification, and conceptual clarification without spoiling the complete solution.

## 🚀 Features

- **Smart Hint System**: Get contextual hints based on the specific LeetCode problem you're working on
- **Multiple Hint Types**:
  - **Algorithmic Direction**: Understand the core algorithm or technique to use
  - **Data Structure Guidance**: Get recommendations on optimal data structures
  - **Edge Case Identification**: Learn about critical edge cases and boundary conditions
  - **Conceptual Clarification**: Understand the underlying concepts and principles
- **Seamless Integration**: Works directly on LeetCode problem pages
- **AI-Powered**: Uses Google's Gemini AI for intelligent, contextual responses
- **Non-Spoiler**: Provides guidance without revealing complete solutions

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **AI Service**: Google Gemini AI API
- **Browser Extension**: Chrome Extension Manifest V3
- **Communication**: RESTful API with CORS support

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- Chrome browser
- Google Gemini AI API key

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dsa-hint-extension.git
   cd dsa-hint-extension
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Create .env file in server directory
   echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env
   ```

4. **Start the server**
   ```bash
   npm start
   # or
   node index.js
   ```

5. **Load the Chrome extension**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the root directory of this project

## 🔧 Configuration

### API Key Setup
1. Get your Google Gemini AI API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add it to the `.env` file in the server directory
3. Restart the server

### Extension ID Configuration
Update the CORS origin in `server/index.js` with your actual Chrome extension ID:
```javascript
app.use(cors({
  origin: 'chrome-extension://your_extension_id_here'
}));
```

## 🎯 Usage

1. **Navigate to a LeetCode problem** (e.g., `https://leetcode.com/problems/two-sum/`)
2. **Click the extension icon** in your Chrome toolbar
3. **Select hint type** from the dropdown menu
4. **Click "Get Hint"** to receive AI-powered guidance
5. **Review the structured hint** to understand the problem better

## 📁 Project Structure

```
dsa-hint-extension/
├── manifest.json          # Chrome extension configuration
├── popup.html            # Extension popup interface
├── popup.js             # Popup functionality
├── content.js           # Content script for LeetCode pages
├── background.js        # Background service worker
├── styles.css           # Extension styling
├── icons/               # Extension icons
│   └── icon128.png
└── server/              # Backend server
    ├── index.js         # Express server with Gemini AI integration
    ├── package.json     # Server dependencies
    └── .env            # Environment variables (create this)
```

## 🔌 API Endpoints

- `POST /api/chat` - Generate hints based on problem title and hint type
  - **Request Body**: `{ title: "problem_title", hintType: "hint_type" }`
  - **Response**: Structured hint in markdown format

## 🚀 Development

### Running in Development Mode
1. Start the server: `cd server && npm start`
2. Load the extension in Chrome
3. Make changes to the code
4. Reload the extension to see changes

### Building for Production
1. Update version in `manifest.json`
2. Test thoroughly on LeetCode problems
3. Package the extension for distribution

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for providing intelligent AI capabilities
- [LeetCode](https://leetcode.com/) for the problem platform
- Chrome Extensions API for browser integration

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the troubleshooting section below
- Ensure your API key is properly configured

## 🔍 Troubleshooting

### Common Issues

1. **"API Key Missing" error**
   - Ensure `.env` file exists in server directory
   - Verify `GEMINI_API_KEY` is set correctly
   - Restart the server after changes

2. **Extension not working on LeetCode**
   - Check if extension is enabled
   - Verify content script permissions
   - Ensure you're on a LeetCode problem page

3. **CORS errors**
   - Update the extension ID in server configuration
   - Restart the server after changes

## 🔮 Future Enhancements

- [ ] Support for other coding platforms (HackerRank, Codeforces)
- [ ] Multiple AI providers (OpenAI, Claude)
- [ ] Hint history and favorites
- [ ] Custom hint templates
- [ ] Performance analytics
- [ ] Mobile app version

---

**Happy Coding! 🚀**

*This extension is designed to help you learn DSA concepts better by providing intelligent guidance without spoiling the learning experience.*

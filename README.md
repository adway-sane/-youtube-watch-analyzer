# 📺 YouTube Watch History Analyzer

A modern, privacy-focused web application that analyzes your YouTube watch history from Google Takeout and provides insightful visualizations of your viewing patterns.

## 🌐 **[🚀 Try the Live Demo](https://adway-sane.github.io/-youtube-watch-analyzer)**

[![YouTube Watch History Analyzer](https://img.shields.io/badge/Demo-Live%20Application-red?style=for-the-badge&logo=youtube&logoColor=white)](https://adway-sane.github.io/-youtube-watch-analyzer)

[![GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-blue?style=flat-square&logo=github)](https://adway-sane.github.io/-youtube-watch-analyzer)
[![React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Chart.js](https://img.shields.io/badge/Charts-Chart.js-FF6384?style=flat-square&logo=chart.js)](https://www.chartjs.org/)
[![Privacy First](https://img.shields.io/badge/Privacy-First-green?style=flat-square&logo=shield)](https://adway-sane.github.io/-youtube-watch-analyzer)

![YouTube Watch History Analyzer](https://via.placeholder.com/800x400/ff0000/ffffff?text=YouTube+Watch+History+Analyzer)

## ✨ Features

- **📊 Top Channels Analysis** - Discover your most-watched YouTube channels
- **⏱️ Daily Watch Time Tracking** - Visualize your viewing habits over time
- **🍿 Binge Session Detection** - Find your longest viewing marathons (3+ videos within 2 hours)
- **📈 Viewing Pattern Analysis** - See when you watch the most (hourly and daily patterns)
- **🔒 Privacy-First** - All data processing happens locally in your browser
- **📱 Responsive Design** - Works perfectly on desktop and mobile devices
- **🚀 No Backend Required** - Pure client-side application

## 🚀 Quick Start

### Option 1: Use the Live Demo
Visit the live application at: **[https://adway-sane.github.io/-youtube-watch-analyzer](https://adway-sane.github.io/-youtube-watch-analyzer)**

### Option 2: Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/adway-sane/-youtube-watch-analyzer.git
   cd youtube-watch-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📥 Getting Your YouTube Data

To use this analyzer, you need to download your YouTube watch history from Google Takeout:

1. Go to [Google Takeout](https://takeout.google.com)
2. Click "Deselect all" then select only "YouTube and YouTube Music"
3. Click "All YouTube data included" and deselect everything except "history"
4. Choose your preferred export format (ZIP is recommended)
5. Click "Create export" and wait for Google to prepare your data
6. Download the archive and extract the `watch-history.json` file
7. Upload this file to the analyzer

## 📊 What You'll Discover

### Statistics Overview
- Total videos watched
- Estimated total watch time
- Number of unique channels
- Average videos per day
- Date range of your data

### Visual Insights
- **Bar Chart**: Top 10 most-watched channels
- **Line Chart**: Daily watch time over your entire history
- **Hourly Pattern**: What times of day you watch most
- **Weekly Pattern**: Which days you're most active

### Binge Session Analysis
- Detection of viewing marathons (3+ videos within 2 hours)
- Longest binge sessions with details
- Total time spent in binge sessions
- Most-binged channels

## 🛠️ Built With

- **React 18** - Modern React with hooks
- **Chart.js** - Beautiful, responsive charts
- **date-fns** - Lightweight date manipulation
- **CSS Grid & Flexbox** - Modern responsive layouts
- **HTML5 File API** - Client-side file processing

## 🏗️ Architecture

```
src/
├── components/
│   ├── FileUpload.js      # Drag & drop file upload
│   ├── Statistics.js      # Statistics overview cards
│   ├── Charts.js          # Chart components
│   └── *.css             # Component styles
├── utils/
│   └── dataProcessor.js   # YouTube data processing logic
├── App.js                # Main application component
└── App.css              # Global styles
```

## 🔒 Privacy & Security

- **No Data Upload**: Your YouTube history never leaves your device
- **No Tracking**: No analytics, cookies, or tracking scripts
- **Open Source**: Full source code available for audit
- **Client-Side Only**: No backend servers or databases

## 🚀 Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d build"`
3. Run: `npm run build && npm run deploy`

## 📈 Future Enhancements

- [ ] Search and filter functionality
- [ ] Export insights as PDF/images
- [ ] Comparison between different time periods
- [ ] Category-based analysis (using video titles)
- [ ] Integration with YouTube API for additional metadata
- [ ] Dark mode theme
- [ ] Multiple file upload for comparison

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Takeout for providing data export functionality
- Chart.js community for excellent charting library
- React community for the amazing ecosystem

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/adway-sane/-youtube-watch-analyzer/issues) page
2. Create a new issue with detailed information
3. Include your browser information and any error messages

---

**⚠️ Note**: This tool estimates watch time based on video count (10 minutes per video average) since YouTube's export doesn't include actual watch duration. The insights are based on when you clicked on videos, not necessarily how much you watched.

Made with ❤️ for YouTube enthusiasts who love their data!
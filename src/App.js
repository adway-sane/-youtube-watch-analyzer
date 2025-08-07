import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import Statistics from './components/Statistics';
import { TopChannelsChart, DailyWatchTimeChart, WatchingPatternsChart } from './components/Charts';
import { YouTubeDataProcessor } from './utils/dataProcessor';
import './App.css';

function App() {
  const [processor, setProcessor] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleFileProcessed = async (rawData) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Add a small delay to show the analyzing state
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const dataProcessor = new YouTubeDataProcessor(rawData);
      
      // Validate that we have some processable data
      if (dataProcessor.processedData.length === 0) {
        throw new Error('No valid YouTube watch history entries found in the file. Please make sure you uploaded the correct watch-history.json file from Google Takeout.');
      }
      
      setProcessor(dataProcessor);
    } catch (err) {
      setError(err.message);
      setProcessor(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setProcessor(null);
    setError(null);
    setIsAnalyzing(false);
  };

  if (isAnalyzing) {
    return (
      <div className="App">
        <div className="analyzing-container">
          <div className="analyzing-content">
            <div className="spinner large"></div>
            <h2>Analyzing Your YouTube History...</h2>
            <p>Processing your watch history and generating insights</p>
          </div>
        </div>
      </div>
    );
  }

  if (processor) {
    const stats = processor.getStatistics();
    const topChannels = processor.getTopChannels(10);
    const dailyWatchTime = processor.getDailyWatchTime();
    const bingeSessions = processor.getBingeSessions();
    const watchingPatterns = processor.getWatchingPatterns();

    return (
      <div className="App">
        <header className="app-header">
          <div className="header-content">
            <h1>📺 YouTube Watch History Analyzer</h1>
            <p>Your YouTube viewing habits analyzed</p>
            <button onClick={handleReset} className="reset-button">
              Upload New File
            </button>
          </div>
        </header>

        <main className="app-main">
          <Statistics stats={stats} bingeSessions={bingeSessions} />
          
          <div className="charts-section">
            <div className="section-header">
              <h2>📊 Your Viewing Patterns</h2>
            </div>
            
            <TopChannelsChart data={topChannels} />
            <DailyWatchTimeChart data={dailyWatchTime} />
            <WatchingPatternsChart data={watchingPatterns} />
          </div>

          {bingeSessions.length > 0 && (
            <div className="binge-sessions-section">
              <div className="section-header">
                <h2>🍿 Your Top Binge Sessions</h2>
                <p>Sessions with 3+ videos watched within 2 hours</p>
              </div>
              
              <div className="binge-sessions-grid">
                {bingeSessions.slice(0, 6).map((session, index) => (
                  <div key={index} className="binge-session-card">
                    <div className="binge-session-header">
                      <span className="binge-session-rank">#{index + 1}</span>
                      <span className="binge-session-count">{session.count} videos</span>
                    </div>
                    <div className="binge-session-details">
                      <p className="binge-session-time">
                        {Math.round(session.estimatedMinutes / 60 * 10) / 10} hours
                      </p>
                      <p className="binge-session-date">
                        {session.start.toLocaleDateString()} at {session.start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                      <div className="binge-session-channels">
                        {Object.entries(
                          session.videos.reduce((acc, video) => {
                            acc[video.channel] = (acc[video.channel] || 0) + 1;
                            return acc;
                          }, {})
                        )
                          .sort(([,a], [,b]) => b - a)
                          .slice(0, 2)
                          .map(([channel, count]) => (
                            <span key={channel} className="binge-channel">
                              {channel} ({count})
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="app-footer">
          <p>
            Built with React • Data processed locally in your browser • 
            <a href="https://takeout.google.com" target="_blank" rel="noopener noreferrer">
              Get your data from Google Takeout
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header welcome">
        <div className="header-content">
          <h1>📺 YouTube Watch History Analyzer</h1>
          <p>Discover your YouTube viewing patterns and habits</p>
          <div className="features-preview">
            <div className="feature">📊 Top channels</div>
            <div className="feature">⏱️ Watch time analysis</div>
            <div className="feature">🍿 Binge sessions</div>
            <div className="feature">📈 Viewing patterns</div>
          </div>
        </div>
      </header>

      <main className="app-main welcome">
        <FileUpload onFileProcessed={handleFileProcessed} />
        
        {error && (
          <div className="error-container">
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Your data is processed locally in your browser and never sent to any server • 
          <a href="https://takeout.google.com" target="_blank" rel="noopener noreferrer">
            Get your data from Google Takeout
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
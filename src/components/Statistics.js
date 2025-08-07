import React from 'react';
import './Statistics.css';

const Statistics = ({ stats, bingeSessions }) => {
  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) {
      return `${remainingMinutes}m`;
    } else if (remainingMinutes === 0) {
      return `${hours}h`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  };

  const formatLargeTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    
    if (days === 0) {
      return `${hours} hours`;
    } else {
      return `${days} days, ${remainingHours} hours`;
    }
  };

  const topBinge = bingeSessions.length > 0 ? bingeSessions[0] : null;

  return (
    <div className="statistics-container">
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">📺</div>
          <div className="stat-content">
            <div className="stat-number">{stats.totalVideos.toLocaleString()}</div>
            <div className="stat-label">Total Videos</div>
          </div>
        </div>

        <div className="stat-card secondary">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <div className="stat-number">{formatLargeTime(stats.estimatedWatchTime)}</div>
            <div className="stat-label">Est. Watch Time</div>
          </div>
        </div>

        <div className="stat-card tertiary">
          <div className="stat-icon">📻</div>
          <div className="stat-content">
            <div className="stat-number">{stats.uniqueChannels}</div>
            <div className="stat-label">Unique Channels</div>
          </div>
        </div>

        <div className="stat-card quaternary">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-number">{stats.averagePerDay}</div>
            <div className="stat-label">Videos/Day</div>
          </div>
        </div>
      </div>

      <div className="additional-stats">
        <div className="date-range">
          <h3>📅 Date Range</h3>
          <p>
            {stats.dateRange ? 
              `${stats.dateRange.start} - ${stats.dateRange.end}` : 
              'No data available'
            }
          </p>
        </div>

        {topBinge && (
          <div className="top-binge">
            <h3>🍿 Longest Binge Session</h3>
            <div className="binge-details">
              <p>
                <strong>{topBinge.count} videos</strong> in {formatTime(topBinge.estimatedMinutes)}
              </p>
              <p className="binge-date">
                {topBinge.start.toLocaleDateString()} at {topBinge.start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </p>
              <div className="binge-channels">
                <p><strong>Top channels in this session:</strong></p>
                <ul>
                  {Object.entries(
                    topBinge.videos.reduce((acc, video) => {
                      acc[video.channel] = (acc[video.channel] || 0) + 1;
                      return acc;
                    }, {})
                  )
                    .sort(([,a], [,b]) => b - a)
                    .slice(0, 3)
                    .map(([channel, count]) => (
                      <li key={channel}>{channel} ({count} videos)</li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {bingeSessions.length > 1 && (
        <div className="binge-sessions-summary">
          <h3>🎯 Binge Sessions Summary</h3>
          <p>
            You had <strong>{bingeSessions.length} binge sessions</strong> (3+ videos within 2 hours)
          </p>
          <div className="binge-stats">
            <div className="binge-stat">
              <span className="binge-number">{bingeSessions.reduce((sum, session) => sum + session.count, 0)}</span>
              <span className="binge-label">Total videos in binges</span>
            </div>
            <div className="binge-stat">
              <span className="binge-number">{Math.round(bingeSessions.reduce((sum, session) => sum + session.estimatedMinutes, 0) / 60)}</span>
              <span className="binge-label">Hours spent binging</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Statistics;

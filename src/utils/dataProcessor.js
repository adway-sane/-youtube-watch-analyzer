import { format, parseISO, differenceInHours, startOfDay, eachDayOfInterval } from 'date-fns';

export class YouTubeDataProcessor {
  constructor(rawData) {
    this.rawData = rawData;
    this.processedData = this.processRawData();
  }

  processRawData() {
    return this.rawData
      .filter(entry => entry.time && entry.title && entry.title !== 'Watched a video that has been deleted.')
      .map(entry => ({
        title: entry.title,
        time: parseISO(entry.time),
        channel: this.extractChannel(entry),
        url: entry.titleUrl || '',
        subtitles: entry.subtitles || []
      }))
      .sort((a, b) => a.time - b.time);
  }

  extractChannel(entry) {
    // Try to extract channel from subtitles (most reliable)
    if (entry.subtitles && entry.subtitles.length > 0) {
      for (const subtitle of entry.subtitles) {
        if (subtitle.name && subtitle.url && subtitle.url.includes('channel/')) {
          return subtitle.name;
        }
      }
    }
    
    // Fallback: try to extract from title or other fields
    if (entry.header && entry.header !== 'YouTube') {
      return entry.header;
    }
    
    return 'Unknown Channel';
  }

  getTopChannels(limit = 10) {
    const channelCounts = {};
    
    this.processedData.forEach(entry => {
      const channel = entry.channel;
      channelCounts[channel] = (channelCounts[channel] || 0) + 1;
    });

    return Object.entries(channelCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([channel, count]) => ({ channel, count }));
  }

  getDailyWatchTime() {
    const dailyData = {};
    
    this.processedData.forEach(entry => {
      const day = format(entry.time, 'yyyy-MM-dd');
      if (!dailyData[day]) {
        dailyData[day] = 0;
      }
      // Estimate 10 minutes per video (since actual duration isn't available)
      dailyData[day] += 10;
    });

    // Fill in missing days with 0
    if (this.processedData.length > 0) {
      const startDate = startOfDay(this.processedData[0].time);
      const endDate = startOfDay(this.processedData[this.processedData.length - 1].time);
      
      const allDays = eachDayOfInterval({ start: startDate, end: endDate });
      
      allDays.forEach(day => {
        const dayStr = format(day, 'yyyy-MM-dd');
        if (!dailyData[dayStr]) {
          dailyData[dayStr] = 0;
        }
      });
    }

    return Object.entries(dailyData)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .map(([date, minutes]) => ({ date, minutes, hours: Math.round(minutes / 60 * 10) / 10 }));
  }

  getBingeSessions() {
    const sessions = [];
    let currentSession = null;
    
    this.processedData.forEach((entry, index) => {
      if (index === 0) {
        currentSession = {
          start: entry.time,
          end: entry.time,
          videos: [entry],
          count: 1
        };
        return;
      }
      
      const prevEntry = this.processedData[index - 1];
      const hoursDiff = differenceInHours(entry.time, prevEntry.time);
      
      // If less than 2 hours between videos, continue the session
      if (hoursDiff <= 2) {
        currentSession.end = entry.time;
        currentSession.videos.push(entry);
        currentSession.count += 1;
      } else {
        // End current session if it has 3+ videos
        if (currentSession.count >= 3) {
          sessions.push({
            ...currentSession,
            duration: differenceInHours(currentSession.end, currentSession.start),
            estimatedMinutes: currentSession.count * 10
          });
        }
        
        // Start new session
        currentSession = {
          start: entry.time,
          end: entry.time,
          videos: [entry],
          count: 1
        };
      }
    });
    
    // Don't forget the last session
    if (currentSession && currentSession.count >= 3) {
      sessions.push({
        ...currentSession,
        duration: differenceInHours(currentSession.end, currentSession.start),
        estimatedMinutes: currentSession.count * 10
      });
    }
    
    return sessions.sort((a, b) => b.count - a.count);
  }

  getWatchingPatterns() {
    const hourlyPattern = new Array(24).fill(0);
    const dailyPattern = new Array(7).fill(0);
    
    this.processedData.forEach(entry => {
      const hour = entry.time.getHours();
      const day = entry.time.getDay(); // 0 = Sunday, 1 = Monday, etc.
      
      hourlyPattern[hour]++;
      dailyPattern[day]++;
    });
    
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    return {
      hourly: hourlyPattern.map((count, hour) => ({ hour, count })),
      daily: dailyPattern.map((count, day) => ({ day: dayNames[day], count }))
    };
  }

  getStatistics() {
    if (this.processedData.length === 0) {
      return {
        totalVideos: 0,
        estimatedWatchTime: 0,
        uniqueChannels: 0,
        averagePerDay: 0,
        dateRange: null
      };
    }

    const totalVideos = this.processedData.length;
    const estimatedWatchTime = totalVideos * 10; // 10 minutes per video
    const uniqueChannels = new Set(this.processedData.map(entry => entry.channel)).size;
    
    const startDate = this.processedData[0].time;
    const endDate = this.processedData[this.processedData.length - 1].time;
    const daysDiff = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)));
    const averagePerDay = Math.round(totalVideos / daysDiff * 10) / 10;
    
    return {
      totalVideos,
      estimatedWatchTime,
      uniqueChannels,
      averagePerDay,
      dateRange: {
        start: format(startDate, 'MMM dd, yyyy'),
        end: format(endDate, 'MMM dd, yyyy')
      }
    };
  }

  searchVideos(query) {
    const searchTerm = query.toLowerCase();
    return this.processedData.filter(entry => 
      entry.title.toLowerCase().includes(searchTerm) ||
      entry.channel.toLowerCase().includes(searchTerm)
    );
  }
}

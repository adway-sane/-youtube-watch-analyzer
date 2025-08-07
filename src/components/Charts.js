import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import './Charts.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const TopChannelsChart = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.channel.length > 20 ? item.channel.substring(0, 20) + '...' : item.channel),
    datasets: [
      {
        label: 'Videos Watched',
        data: data.map(item => item.count),
        backgroundColor: [
          '#FF0000', '#CC0000', '#FF3333', '#FF6666', '#FF9999',
          '#FFCCCC', '#990000', '#FF4444', '#FF7777', '#FFAAAA'
        ],
        borderColor: '#CC0000',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Top Channels by Videos Watched',
        font: { size: 16, weight: 'bold' },
        color: '#333'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.parsed.y} videos`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: '#666'
        },
        grid: {
          color: '#f0f0f0'
        }
      },
      x: {
        ticks: {
          color: '#666',
          maxRotation: 45
        },
        grid: {
          display: false
        }
      },
    },
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export const DailyWatchTimeChart = ({ data }) => {
  const chartData = {
    labels: data.map(item => {
      const date = new Date(item.date);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: 'Watch Time (minutes)',
        data: data.map(item => item.minutes),
        borderColor: '#FF0000',
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FF0000',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Daily Watch Time',
        font: { size: 16, weight: 'bold' },
        color: '#333'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const hours = Math.round(context.parsed.y / 60 * 10) / 10;
            return `${context.parsed.y} minutes (${hours} hours)`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Minutes',
          color: '#666'
        },
        ticks: {
          color: '#666'
        },
        grid: {
          color: '#f0f0f0'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Date',
          color: '#666'
        },
        ticks: {
          color: '#666',
          maxTicksLimit: 15
        },
        grid: {
          display: false
        }
      },
    },
  };

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
};

export const WatchingPatternsChart = ({ data }) => {
  const hourlyData = {
    labels: data.hourly.map(item => `${item.hour}:00`),
    datasets: [
      {
        label: 'Videos Watched',
        data: data.hourly.map(item => item.count),
        backgroundColor: 'rgba(255, 0, 0, 0.6)',
        borderColor: '#FF0000',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const dailyData = {
    labels: data.daily.map(item => item.day),
    datasets: [
      {
        label: 'Videos Watched',
        data: data.daily.map(item => item.count),
        backgroundColor: [
          '#FF0000', '#FF3333', '#FF6666', '#FF9999',
          '#FFCCCC', '#CC0000', '#990000'
        ],
        borderWidth: 0,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.parsed.y || context.parsed} videos`;
          }
        }
      }
    },
  };

  const hourlyOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: {
        display: true,
        text: 'Hourly Watching Pattern',
        font: { size: 14, weight: 'bold' },
        color: '#333'
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: '#666' },
        grid: { color: '#f0f0f0' }
      },
      x: {
        ticks: { color: '#666', maxTicksLimit: 12 },
        grid: { display: false }
      },
    },
  };

  const dailyOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: {
        display: true,
        text: 'Weekly Watching Pattern',
        font: { size: 14, weight: 'bold' },
        color: '#333'
      },
    },
  };

  return (
    <div className="patterns-container">
      <div className="chart-container small">
        <Bar data={hourlyData} options={hourlyOptions} />
      </div>
      <div className="chart-container small">
        <Doughnut data={dailyData} options={dailyOptions} />
      </div>
    </div>
  );
};

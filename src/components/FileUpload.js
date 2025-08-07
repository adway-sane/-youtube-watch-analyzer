import React, { useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileProcessed }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  const processFile = async (file) => {
    if (!file) return;
    
    if (!file.name.endsWith('.json')) {
      setError('Please upload a JSON file from Google Takeout');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Basic validation for YouTube watch history format
      if (!Array.isArray(data)) {
        throw new Error('Invalid format: Expected an array of watch history entries');
      }

      onFileProcessed(data);
    } catch (err) {
      setError(`Error processing file: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-area ${isDragOver ? 'drag-over' : ''} ${isProcessing ? 'processing' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isProcessing ? (
          <div className="processing-state">
            <div className="spinner"></div>
            <p>Processing your watch history...</p>
          </div>
        ) : (
          <>
            <div className="upload-icon">📁</div>
            <h3>Upload Your YouTube Watch History</h3>
            <p>
              Drag and drop your <code>watch-history.json</code> file here, or click to browse
            </p>
            <input
              type="file"
              accept=".json"
              onChange={handleFileSelect}
              className="file-input"
              id="file-input"
            />
            <label htmlFor="file-input" className="file-input-label">
              Choose File
            </label>
            <div className="help-text">
              <p>
                <strong>How to get your data:</strong>
              </p>
              <ol>
                <li>Go to <a href="https://takeout.google.com" target="_blank" rel="noopener noreferrer">Google Takeout</a></li>
                <li>Select "YouTube and YouTube Music"</li>
                <li>Choose "history" → "watch-history.json"</li>
                <li>Download and upload the JSON file here</li>
              </ol>
            </div>
          </>
        )}
      </div>
      
      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUpload;

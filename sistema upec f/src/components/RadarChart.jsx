import React, { useEffect, useRef } from 'react';

const RadarChart = ({ data, width = 400, height = 400 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 60;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw background circles
    const levels = 5;
    for (let i = levels; i > 0; i--) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, (radius / levels) * i, 0, 2 * Math.PI);
      ctx.strokeStyle = '#e0e0e0';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw axes
    const angleStep = (2 * Math.PI) / data.length;
    data.forEach((item, index) => {
      const angle = angleStep * index - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      // Draw line
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.strokeStyle = '#ddd';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw label
      const labelX = centerX + (radius + 40) * Math.cos(angle);
      const labelY = centerY + (radius + 40) * Math.sin(angle);
      ctx.fillStyle = '#666';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Wrap text if too long
      const words = item.label.split(' ');
      if (words.length > 2) {
        ctx.fillText(words.slice(0, 2).join(' '), labelX, labelY - 6);
        ctx.fillText(words.slice(2).join(' '), labelX, labelY + 6);
      } else {
        ctx.fillText(item.label, labelX, labelY);
      }
    });

    // Draw data polygon
    ctx.beginPath();
    data.forEach((item, index) => {
      const angle = angleStep * index - Math.PI / 2;
      const value = Math.min(Math.max(item.value, 0), 100);
      const distance = (radius * value) / 100;
      const x = centerX + distance * Math.cos(angle);
      const y = centerY + distance * Math.sin(angle);

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 107, 63, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#006B3F';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw data points
    data.forEach((item, index) => {
      const angle = angleStep * index - Math.PI / 2;
      const value = Math.min(Math.max(item.value, 0), 100);
      const distance = (radius * value) / 100;
      const x = centerX + distance * Math.cos(angle);
      const y = centerY + distance * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = '#006B3F';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw value
      ctx.fillStyle = '#006B3F';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(value.toFixed(0) + '%', x, y - 10);
    });

    // Draw center point
    ctx.beginPath();
    ctx.arc(centerX, centerY, 3, 0, 2 * Math.PI);
    ctx.fillStyle = '#666';
    ctx.fill();

  }, [data, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ maxWidth: '100%', height: 'auto' }}
    />
  );
};

export default RadarChart;

import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './PriceChart.css';

function PriceChart({ data, metal, color }) {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return [];
    }

    // Group data by day and calculate average price per day
    const dailyData = {};
    
    data.forEach(entry => {
      const date = new Date(entry.timestamp);
      const dayKey = date.toLocaleDateString('en-IN', { 
        month: 'short', 
        day: 'numeric' 
      });
      
      if (!dailyData[dayKey]) {
        dailyData[dayKey] = {
          date: dayKey,
          prices: []
        };
      }
      
      dailyData[dayKey].prices.push(entry.price);
    });

    // Calculate average price for each day
    return Object.values(dailyData).map(day => ({
      date: day.date,
      price: parseFloat((day.prices.reduce((a, b) => a + b, 0) / day.prices.length).toFixed(2)),
      min: parseFloat(Math.min(...day.prices).toFixed(2)),
      max: parseFloat(Math.max(...day.prices).toFixed(2))
    })).sort((a, b) => {
      // Sort by date
      return new Date(a.date) - new Date(b.date);
    });
  }, [data]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.date}</p>
          <p className="tooltip-value" style={{ color: color }}>
            ₹{payload[0].value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          {payload[0].payload.min !== payload[0].payload.max && (
            <p className="tooltip-range">
              Range: ₹{payload[0].payload.min.toLocaleString('en-IN', { minimumFractionDigits: 2 })} - ₹{payload[0].payload.max.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3>{metal} - 7 Day History</h3>
        </div>
        <div className="chart-placeholder">
          <p>Loading historical data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{metal} - 7 Day History</h3>
        <div className="chart-stats">
          <span>₹{chartData[chartData.length - 1]?.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#efefef" />
          <XAxis 
            dataKey="date" 
            stroke="#8e8e8e"
            style={{ fontSize: '11px' }}
            tick={{ fill: '#8e8e8e' }}
          />
          <YAxis 
            stroke="#8e8e8e"
            style={{ fontSize: '11px' }}
            tick={{ fill: '#8e8e8e' }}
            label={{ value: 'Price (₹)', angle: -90, position: 'insideLeft', style: { fill: '#8e8e8e', fontSize: '11px' } }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke={color}
            strokeWidth={3}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
            name={`${metal} Price`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PriceChart;


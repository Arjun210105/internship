import React, { useState } from 'react';
import { 
  FiFilter, 
  FiSettings, 
  FiBarChart2, 
  FiRefreshCw,
  FiClock,
  FiMapPin,
  FiZap,
  FiSearch,
  FiX,
  FiEye,
  FiCpu
} from 'react-icons/fi';
import { TIME_RANGES, MAGNITUDE_CATEGORIES } from '../services/earthquakeService';
import StatisticsPanel from './StatisticsPanel';
import EarthquakeList from './EarthquakeList';
import PredictionPanel from './PredictionPanel';
import EarthquakeVisualization3D from './EarthquakeVisualization3D';
import SettingsModal from './SettingsModal';

const Sidebar = ({ 
  isOpen,
  onToggle,
  filters,
  onFiltersChange,
  statistics,
  earthquakes,
  onEarthquakeSelect,
  onRefresh,
  loading,
  mapStyle,
  onMapStyleChange,
  autoFit,
  onAutoFitChange
}) => {
  const [activeTab, setActiveTab] = useState('filters');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const tabs = [
    { id: 'filters', label: 'Filters', icon: FiFilter },
    { id: 'statistics', label: 'Statistics', icon: FiBarChart2 },
    { id: 'earthquakes', label: 'Earthquakes', icon: FiMapPin },
    { id: 'prediction', label: 'AI Analysis', icon: FiCpu },
    { id: '3d', label: '3D View', icon: FiEye },
    { id: 'settings', label: 'Settings', icon: FiSettings }
  ];


  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      timeRange: 'day',
      minMagnitude: '',
      maxMagnitude: '',
      region: '',
      minDepth: '',
      maxDepth: ''
    });
    setSearchTerm('');
  };


  const filteredEarthquakes = earthquakes?.features?.filter(feature => {
    const place = feature.properties.place || '';
    return place.toLowerCase().includes(searchTerm.toLowerCase());
  }) || [];

  return (
    <>
      {/* Toggle Button - Hamburger Menu */}
      <button
        onClick={onToggle}
        className={`fixed top-4 left-4 z-[1001] bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 rounded-lg p-3 shadow-lg border border-gray-200 group ${
          isOpen ? 'lg:hidden' : ''
        }`}
        aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isOpen ? (
          <FiX className="w-5 h-5 text-gray-700" />
        ) : (
          <div className="w-5 h-5 flex flex-col justify-center items-center space-y-1">
            <div className="w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-200 group-hover:bg-blue-600"></div>
            <div className="w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-200 group-hover:bg-blue-600"></div>
            <div className="w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-200 group-hover:bg-blue-600"></div>
          </div>
        )}
      </button>


      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-[1000] w-96 bg-white/95 backdrop-blur-md border-r border-gray-200 shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div>
            <h2 className="text-lg font-bold">Earthquake Monitor</h2>
            <p className="text-xs text-blue-100">Real-time seismic activity</p>
          </div>
          <div className="flex items-center">
            <button
              onClick={onToggle}
              className="p-2 hover:bg-blue-500/50 rounded transition-colors"
              aria-label="Close sidebar"
              title="Close sidebar"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'settings') {
                    setIsSettingsOpen(true);
                  } else {
                    setActiveTab(tab.id);
                  }
                }}
                className={`flex-1 px-3 py-2 text-xs font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-white border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4 mx-auto mb-1" />
                <span className="block">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          {/* Main Content Area */}
          <div className="flex-1">
          {/* Filters Tab */}
          {activeTab === 'filters' && (
            <div className="p-4 space-y-6">
              {/* Refresh Button */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-800 flex items-center">
                  <FiClock className="w-4 h-4 mr-2" />
                  Time Range
                </h3>
                <button
                  onClick={onRefresh}
                  disabled={loading}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Refresh data"
                >
                  <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              <select
                value={filters.timeRange}
                onChange={(e) => handleFilterChange('timeRange', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {Object.values(TIME_RANGES).map(range => (
                  <option key={range.key} value={range.key}>
                    {range.label}
                  </option>
                ))}
              </select>

              {/* Magnitude Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <FiZap className="w-4 h-4 mr-2" />
                  Magnitude Range
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Min</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={filters.minMagnitude}
                      onChange={(e) => handleFilterChange('minMagnitude', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0.0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Max</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={filters.maxMagnitude}
                      onChange={(e) => handleFilterChange('maxMagnitude', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="10.0"
                    />
                  </div>
                </div>
              </div>

              {/* Region Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <FiMapPin className="w-4 h-4 mr-2" />
                  Region Filter
                </h3>
                <input
                  type="text"
                  value={filters.region}
                  onChange={(e) => handleFilterChange('region', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., California, Japan, Chile"
                />
              </div>

              {/* Depth Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Depth Range (km)</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Min</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={filters.minDepth}
                      onChange={(e) => handleFilterChange('minDepth', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Max</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={filters.maxDepth}
                      onChange={(e) => handleFilterChange('maxDepth', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="700"
                    />
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear All Filters
              </button>

              {/* Quick Magnitude Filters */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Quick Filters</h3>
                <div className="space-y-2">
                  {Object.values(MAGNITUDE_CATEGORIES).map(category => (
                    <button
                      key={category.label}
                      onClick={() => {
                        handleFilterChange('minMagnitude', category.min);
                        handleFilterChange('maxMagnitude', category.max);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <div 
                          className="w-3 h-3 rounded-full mr-3"
                          style={{ backgroundColor: category.color }}
                        ></div>
                        {category.label}
                      </div>
                      <span className="text-gray-500">{category.min}+ M</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Statistics Tab */}
          {activeTab === 'statistics' && (
            <StatisticsPanel statistics={statistics} earthquakes={earthquakes} />
          )}

          {/* Earthquakes List Tab */}
          {activeTab === 'earthquakes' && (
            <div className="p-4">
              <div className="mb-4">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Search earthquakes by location..."
                  />
                </div>
              </div>
              <EarthquakeList 
                earthquakes={filteredEarthquakes}
                onEarthquakeSelect={onEarthquakeSelect}
                searchTerm={searchTerm}
              />
            </div>
          )}

          {/* AI Prediction Tab */}
          {activeTab === 'prediction' && (
            <PredictionPanel 
              earthquakes={earthquakes}
              statistics={statistics}
            />
          )}

          {/* 3D Visualization Tab */}
          {activeTab === '3d' && (
            <div className="h-96">
              <EarthquakeVisualization3D 
                earthquakes={earthquakes}
                isVisible={true}
              />
            </div>
          )}

          </div>
          
          {/* Sidebar Footer with Close Button */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">
                Press <kbd className="px-1.5 py-0.5 bg-white rounded border text-gray-700">S</kbd> or <kbd className="px-1.5 py-0.5 bg-white rounded border text-gray-700">Esc</kbd> to close
              </div>
              <button
                onClick={onToggle}
                className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                title="Close sidebar"
              >
                <FiX className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        mapStyle={mapStyle}
        onMapStyleChange={onMapStyleChange}
        autoFit={autoFit}
        onAutoFitChange={onAutoFitChange}
        filters={filters}
        earthquakes={earthquakes}
      />

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[999] lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default Sidebar;

import React from 'react';
import { X, MapPin, Calendar, Activity, Droplets } from 'lucide-react';
import { ArgoFloat } from '../../types/argo';
import { format } from 'date-fns';

interface FloatDetailsProps {
  float: ArgoFloat;
  onClose: () => void;
}

export const FloatDetails: React.FC<FloatDetailsProps> = ({ float, onClose }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Float {float.wmo}
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        >
          <X className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-start space-x-2">
            <Activity className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-500">Status</p>
              <p className={`font-medium ${
                float.status === 'active' ? 'text-green-600' : 'text-red-600'
              }`}>
                {float.status}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <Calendar className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-500">Last Update</p>
              <p className="font-medium text-gray-800">
                {format(new Date(float.lastUpdate), 'MMM dd, yyyy')}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-500">Position</p>
              <p className="font-medium text-gray-800">
                {float.latitude.toFixed(2)}°, {float.longitude.toFixed(2)}°
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <Droplets className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-500">BGC Sensor</p>
              <p className={`font-medium ${float.hasBGC ? 'text-blue-600' : 'text-gray-500'}`}>
                {float.hasBGC ? 'Available' : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { ArgoMap } from '../Map/ArgoMap';
import { StatCards } from './StatCards';
import { FloatDetails } from './FloatDetails';
import { ProfileChart } from '../Charts/ProfileChart';
import { TSChart } from '../Charts/TSChart';
import { ArgoFloat, ArgoProfile } from '../../types/argo';
import { mockApi } from '../../utils/mockApi';

export const Dashboard: React.FC = () => {
  const [floats, setFloats] = useState<ArgoFloat[]>([]);
  const [selectedFloat, setSelectedFloat] = useState<ArgoFloat | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<ArgoProfile | null>(null);
  const [loadingFloats, setLoadingFloats] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(false);

  useEffect(() => {
    const fetchFloats = async () => {
      setLoadingFloats(true);
      try {
        const { data, error } = await mockApi.getFloats();
        if (error) {
          console.error('Error fetching floats:', error);
        } else {
          setFloats(data);
        }
      } catch (error) {
        console.error('Error fetching floats:', error);
      }
      setLoadingFloats(false);
    };
    fetchFloats();
  }, []);

  const handleSelectFloat = async (float: ArgoFloat) => {
    setSelectedFloat(float);
    setSelectedProfile(null);
    setLoadingProfile(true);
    
    try {
      // Fetch the latest profile for the selected float
      const { data, error } = await mockApi.getLatestProfile(float.id);

      if (error) {
        console.error('Error fetching profile:', error);
      } else if (data) {
        const profileData = data.argo_measurements[0];
        setSelectedProfile({
          ...data,
          pressures: profileData.pressures,
          temperatures: profileData.temperatures,
          salinities: profileData.salinities,
          oxygens: profileData.oxygens,
        } as ArgoProfile);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
    setLoadingProfile(false);
  };

  return (
    <div className="space-y-6">
      <StatCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ArgoMap 
            floats={floats}
            loading={loadingFloats}
            onFloatSelect={handleSelectFloat}
          />
        </div>
        
        <div className="space-y-6">
          {selectedFloat ? (
            <FloatDetails 
              float={selectedFloat}
              onClose={() => setSelectedFloat(null)}
            />
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center h-full flex items-center justify-center">
              <p className="text-gray-500">Select a float on the map to view details</p>
            </div>
          )}
          
          {loadingProfile && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
              <p className="text-gray-500 animate-pulse">Loading profile data...</p>
            </div>
          )}

          {selectedProfile && (
            <>
              <ProfileChart profile={selectedProfile} parameter="temperature" />
              <ProfileChart profile={selectedProfile} parameter="salinity" />
              {selectedProfile.oxygens && (
                <ProfileChart profile={selectedProfile} parameter="oxygen" />
              )}
              <TSChart profile={selectedProfile} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

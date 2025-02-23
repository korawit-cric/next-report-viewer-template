/* eslint-disable @typescript-eslint/no-unnecessary-condition */
/* eslint-disable @typescript-eslint/no-use-before-define */
/* eslint-disable react/button-has-type */
/* eslint-disable max-lines */
/* eslint-disable no-console */
/* eslint-disable complexity */
/* eslint-disable react/function-component-definition */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useRouter } from '@/libs/next-intl';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { useLocationTracker } from '@/hooks/locationTracker/use-location-tracker';

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: string;
}

export type LocationByIp = {
  ip: string;
  network: string;
  version: string;
  city: string;
  region: string;
  region_code: string;
  country: string;
  country_name: string;
  country_code: string;
  country_code_iso3: string;
  country_capital: string;
  country_tld: string;
  continent_code: string;
  in_eu: boolean;
  postal: string;
  latitude: number;
  longitude: number;
  timezone: string;
  utc_offset: string;
  country_calling_code: string;
  currency: string;
  currency_name: string;
  languages: string;
  country_area: number;
  country_population: number;
  asn: string;
  org: string;
};

export default function LocationTracker() {
  const [userId, setUserId] = useState<string>('');
  const [location, setLocation] = useState<GeolocationPosition | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<LocationData[]>([]);

  const [data, setData] = useState<LocationByIp | null>(null);
  const [error, setError] = useState<string | null>(null);

  const params = useSearchParams();
  const { push: redirectTo } = useRouter();
  const { storeLocationMutation } = useLocationTracker();
  const { storeLocationAsync } = storeLocationMutation();

  const destination = params.get('to');
  const label = params.get('label');
  const skipGeo = params.get('skip');

  // const fetchLocationHistory = async () => {
  //   try {
  //     const response = await fetch(`/api/locations/${userId}`);
  //     if (!response.ok) throw new Error('Failed to fetch history');
  //     const data = await response.json();
  //     setHistory(data);
  //   } catch (error) {
  //     toast.error('Failed to load location history');
  //   }
  // };

  const handleGetUserId = () => {
    const storedUserId = localStorage.getItem('geoUserId');

    if (storedUserId) {
      setUserId(storedUserId);

      return storedUserId;
    }

    const newUserId = crypto.randomUUID();
    localStorage.setItem('geoUserId', newUserId);
    setUserId(newUserId);

    return newUserId;
  };

  const handleTrackLocationByIp = async (): Promise<LocationByIp> => {
    try {
      const res = await fetch('https://ipapi.co/json/');

      if (!res.ok) throw new Error('Failed to fetch geolocation data');

      const ipData = await res.json() as LocationByIp;
      setData(ipData);

      return ipData; // Return the IP data directly
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      setError(err?.message);
      throw err; // Re-throw to handle in the caller
    }
  };

  const handleTrackLocation = useCallback(async () => {
    // if (!navigator.geolocation) {
    //    toast.error('Geolocation is not supported in your browser');
    //    return;
    // }

    if (skipGeo) {
      const _userId = handleGetUserId();
      const _locationByIp = await handleTrackLocationByIp();
      await storeLocationAsync({
        userId: _userId ?? 'unknown',
        label: label ?? 'none',
        type: 'ip',
        latitude: _locationByIp?.latitude ?? 0,
        longitude: _locationByIp?.longitude ?? 0,
        accuracy: 0,
        region: _locationByIp?.region ?? 'unknown',
        city: _locationByIp?.city ?? 'unknown',
        ip: _locationByIp?.ip ?? 'unknown',
        network: _locationByIp?.network ?? 'unknown',
        org: _locationByIp?.org ?? 'unknown',
        asn: _locationByIp?.asn ?? 'unknown',
      });
      const defaultDestination = `https://www.google.com/`;
      redirectTo(destination ?? defaultDestination);
      
      return;
    }

    setIsLoading(true);

    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
          });
        },
      );

      setLocation(position);

      const _userId = handleGetUserId();
      const _locationByIp = await handleTrackLocationByIp();
      await storeLocationAsync(
        {
          userId: _userId ?? 'unknown',
          label: label ?? 'none',
          type: 'gps',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          region: _locationByIp?.region ?? 'unknown',
          city: _locationByIp?.city ?? 'unknown',
          ip: _locationByIp?.ip ?? 'unknown',
          network: _locationByIp?.network ?? 'unknown',
          org: _locationByIp?.org ?? 'unknown',
          asn: _locationByIp?.asn ?? 'unknown',
        },
        {
          onSuccess: () => {
            // toast.success('Location saved successfully!');
            // await fetchLocationHistory();
          },
          onError: () => {
            // const message = error instanceof Error ? error.message : 'Failed to save location';
            // toast.error(message);
          },
        },
      );
    } catch (_error) {
      console.error(_error);

      const _userId = handleGetUserId();
      const _locationByIp = await handleTrackLocationByIp();
      await storeLocationAsync({
        userId: _userId ?? 'unknown',
        label: label ?? 'none',
        type: 'ip',
        latitude: _locationByIp?.latitude ?? 0,
        longitude: _locationByIp?.longitude ?? 0,
        accuracy: 0,
        region: _locationByIp?.region ?? 'unknown',
        city: _locationByIp?.city ?? 'unknown',
        ip: _locationByIp?.ip ?? 'unknown',
        network: _locationByIp?.network ?? 'unknown',
        org: _locationByIp?.org ?? 'unknown',
        asn: _locationByIp?.asn ?? 'unknown',
      });
    } finally {
      setIsLoading(false);
      // toast.success(`Location tracking success`);
      const defaultDestination = `https://www.google.com/`;
      redirectTo(destination ?? defaultDestination);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Initialize user ID
  useEffect(() => {
    const startTrackOperations = async () => {
      await handleTrackLocation();
    };
    startTrackOperations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='absolute top-0 left-0 m-4'>
      <div className='loader'>Redirecting...</div>
      {/* <p>
               <strong>IP Address:</strong> {data?.ip}
            </p>
            <h2>Location Details</h2>
            <pre>{JSON.stringify(data, null, 2)}</pre> */}
      {/* <pre>{data?.city}</pre> */}
    </div>
  );

  return (
    <div className='space-y-8'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold text-gray-800 mb-2'>
          Location Tracker
        </h1>
        <p className='text-gray-600'>
          {userId ? `User ID: ${userId}` : 'Initializing...'}
        </p>
      </div>

      <div className='flex justify-center'>
        <button
          className={`px-6 py-3 rounded-lg font-medium transition-all
                  ${
                    isLoading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-primary hover:bg-blue-600 text-white'
                  }
               `}
          disabled={isLoading}
          onClick={handleTrackLocation}
        >
          {isLoading ? 'Tracking...' : 'Track Current Location'}
        </button>
      </div>

      {location && (
        <div className='bg-white p-6 rounded-xl shadow-lg'>
          <h2 className='text-xl font-semibold mb-4 text-gray-800'>
            Current Location
          </h2>
          <div className='space-y-3'>
            <LocationItem
              label='Latitude'
              value={location?.coords.latitude.toFixed(6) ?? ''}
            />
            <LocationItem
              label='Longitude'
              value={location?.coords.longitude.toFixed(6) ?? ''}
            />
            <LocationItem
              label='Accuracy'
              value={`${location?.coords.accuracy.toFixed(1) ?? ''} meters`}
            />
            <LocationItem
              label='Timestamp'
              value={new Date(location?.timestamp ?? '').toLocaleString()}
            />
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className='bg-white p-6 rounded-xl shadow-lg'>
          <h2 className='text-xl font-semibold mb-4 text-gray-800'>
            Location History
          </h2>
          <div className='space-y-4'>
            {history.map((loc, index) => (
              <div key={index} className='border-b pb-3 last:border-b-0'>
                <div className='flex justify-between text-sm'>
                  <span className='text-gray-600'>
                    {new Date(loc.timestamp).toLocaleDateString()}
                  </span>
                  <span className='text-gray-500'>
                    {new Date(loc.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className='grid grid-cols-2 gap-2 mt-1'>
                  <LocationItem label='Lat' value={loc.latitude.toFixed(4)} />
                  <LocationItem label='Lon' value={loc.longitude.toFixed(4)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const LocationItem = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className='flex justify-between'>
      <span className='text-gray-600 font-medium'>{label}:</span>
      <span className='text-gray-800'>{value}</span>
    </div>
  );
};

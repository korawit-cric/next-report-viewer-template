'use client';

import { useLocationTracker } from "@/hooks/locationTracker/use-location-tracker";

const ReportsPage = (): JSX.Element => {
   const { getAllLocationReports } = useLocationTracker()
   const { data } = getAllLocationReports()

   return (
      <div className="flex flex-col w-full p-16 gap-4">
         {data?.map((_data) => (
            <div key={_data.id}>
               <p><strong>ID:</strong> {_data.id}</p>
               <p><strong>User ID:</strong> {_data.userId}</p>
               <p><strong>Type:</strong> {_data.type}</p>
               <p><strong>Label:</strong> {_data.label}</p>
               <p><strong>City:</strong> {_data.city}</p>
               <p><strong>Region:</strong> {_data.region}</p>
               <p><strong>IP:</strong> {_data.ip}</p>
               <p><strong>Network:</strong> {_data.network}</p>
               <p><strong>Latitude:</strong> {_data.latitude.toString()}</p>
               <p><strong>Longitude:</strong> {_data.longitude.toString()}</p>
               <p><strong>ASN:</strong> {_data.asn}</p>
               <p><strong>Org:</strong> {_data.org}</p>
               <p><strong>Timestamp:</strong> {_data.timestamp.toString()}</p>
            </div>
         ))}
      </div>
   );
};

export default ReportsPage;

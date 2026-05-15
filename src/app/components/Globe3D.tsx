import { useEffect, useRef, useState } from 'react';
import Globe from 'globe.gl';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Wind, Sun, Waves, AlertTriangle, TreePine, MapPin } from 'lucide-react';

interface Globe3DProps {
  onLocationSelect: (location: NASALocation) => void;
}

interface NASALocation {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  type: 'hurricane' | 'wildfire' | 'drought' | 'flood' | 'earthquake' | 'climate';
  title: string;
  description: string;
  nasaResponse: string;
  impact: string;
  technology: string;
  year: string;
  image: string;
  sourceLink: string;
  x: number;
  y: number;
}

const nasaLocations: NASALocation[] = [
  {
    id: 'hurricane-katrina',
    name: 'Hurricane Katrina',
    coordinates: { lat: 29.95, lng: -90.07 },
    type: 'hurricane',
    title: 'Hurricane Katrina Response',
    description: 'NASA satellites provided critical data for Hurricane Katrina response and recovery efforts in 2005.',
    nasaResponse: 'NASA\'s Terra, Aqua, and TRMM satellites tracked the hurricane\'s formation, intensity, and path. The data helped emergency responders coordinate evacuations and assess damage.',
    impact: 'Enabled better coordination of rescue operations and damage assessment, helping save thousands of lives.',
    technology: 'MODIS imaging, TRMM precipitation radar, and advanced atmospheric monitoring',
    year: '2005',
    image: 'https://cdn.britannica.com/74/121674-050-C458B2B5/satellite-image-National-Oceanic-and-Atmospheric-Administration-August-28-2005.jpg',
    sourceLink: 'https://earthobservatory.nasa.gov/images/15395/hurricane-katrina',
    x: 25,
    y: 45
  },
  {
    id: 'australia-fires',
    name: 'Australian Bushfires',
    coordinates: { lat: -33.87, lng: 151.21 },
    type: 'wildfire',
    title: 'Australian Bushfire Monitoring',
    description: 'NASA satellites monitored the devastating 2019-2020 Australian bushfire season from space.',
    nasaResponse: 'NASA\'s MODIS and VIIRS instruments detected fire hotspots, tracked smoke plumes, and measured air quality impacts across the Pacific.',
    impact: 'Provided real-time fire mapping that helped coordinate firefighting efforts and public safety warnings.',
    technology: 'MODIS active fire detection, VIIRS night-time imagery, and aerosol monitoring',
    year: '2019-2020',
    image: 'https://i.guim.co.uk/img/media/f7f54f7ea885bc9d51fb93a7ce3b5126a4da3dd8/0_27_4898_2940/master/4898.jpg?width=1200&quality=85&auto=format&fit=max&s=394744da4bcdb7dfe648229284bc669f',
    sourceLink: 'https://earthobservatory.nasa.gov/images/149039/australian-fires-fueled-unprecedented-blooms',
    x: 85,
    y: 70
  },
  {
    id: 'sahel-drought',
    name: 'Sahel Drought',
    coordinates: { lat: 15.0, lng: 0.0 },
    type: 'drought',
    title: 'Sahel Drought Monitoring',
    description: 'NASA satellites monitor ongoing drought conditions across Africa\'s Sahel region.',
    nasaResponse: 'NASA\'s GRACE satellites measure groundwater depletion while MODIS monitors vegetation health and crop conditions.',
    impact: 'Early warning systems help communities prepare for food shortages and manage water resources.',
    technology: 'GRACE groundwater monitoring, MODIS vegetation indices, and precipitation analysis',
    year: '2010-present',
    image: 'https://www.giss.nasa.gov/research/briefs/archive/2010_druyan_09/arm_s.jpg',
    sourceLink: 'https://www.giss.nasa.gov/research/briefs/archive/2010_druyan_09/',
    x: 50,
    y: 35
  },
  {
    id: 'haiti-earthquake',
    name: 'Haiti Earthquake',
    coordinates: { lat: 18.54, lng: -72.34 },
    type: 'earthquake',
    title: 'Haiti Earthquake Response',
    description: 'NASA provided crucial satellite imagery for Haiti earthquake disaster response in 2010.',
    nasaResponse: 'NASA quickly deployed emergency satellite imaging to assess damage and support rescue operations coordination.',
    impact: 'Rapid damage assessment helped international relief efforts reach the most affected areas quickly.',
    technology: 'High-resolution optical imaging, SAR damage detection, and emergency response protocols',
    year: '2010',
    image: 'https://res.cloudinary.com/aenetworks/image/upload/c_fill,w_1200,h_630,g_auto/dpr_auto/f_auto/q_auto:eco/v1/haiti-earthquake-gettyimages-97108718',
    sourceLink: 'https://earthobservatory.nasa.gov/images/148713/earthquake-in-haiti-triggers-landslides',
    x: 20,
    y: 40
  },
  {
    id: 'pakistan-floods',
    name: 'Pakistan Floods',
    coordinates: { lat: 30.38, lng: 69.35 },
    type: 'flood',
    title: 'Pakistan Flood Monitoring',
    description: 'NASA satellites tracked the massive 2022 Pakistan floods that affected 33 million people.',
    nasaResponse: 'NASA\'s MODIS and Landsat satellites mapped flood extent while TRMM measured precipitation patterns.',
    impact: 'Flood mapping helped humanitarian organizations plan relief operations and assess agricultural damage.',
    technology: 'MODIS flood mapping, Landsat change detection, and precipitation monitoring',
    year: '2022',
    image: 'https://imageio.forbes.com/specials-images/imageserve/63501f2565489c433aad84f4/TOPSHOT-PAKISTAN-WEATHER-FLOODS/0x0.jpg?crop=3374,1898,x0,y76,safe&height=399&width=711&fit=bounds',
    sourceLink: 'https://earthobservatory.nasa.gov/images/150279/devastating-floods-in-pakistan',
    x: 70,
    y: 30
  },
  {
    id: 'arctic-ice',
    name: 'Arctic Ice Loss',
    coordinates: { lat: 85.0, lng: 0.0 },
    type: 'climate',
    title: 'Arctic Sea Ice Monitoring',
    description: 'NASA tracks Arctic sea ice decline as a critical indicator of climate change.',
    nasaResponse: 'NASA\'s ICESat and MODIS monitor ice thickness, extent, and seasonal changes with unprecedented accuracy.',
    impact: 'Data helps climate scientists understand global warming impacts and inform policy decisions.',
    technology: 'ICESat laser altimetry, MODIS ice mapping, and long-term climate monitoring',
    year: '1979-present',
    image: 'https://svs.gsfc.nasa.gov/vis/a000000/a003800/a003802/SSMI_plainversion.2049_print.jpg',
    sourceLink: 'https://earthobservatory.nasa.gov/world-of-change/sea-ice-arctic',
    x: 50,
    y: 5
  },
  {
    id: 'california-fires',
    name: 'California Wildfires',
    coordinates: { lat: 36.7783, lng: -119.4179 },
    type: 'wildfire',
    title: 'California Wildfire Monitoring',
    description: 'NASA monitors California\'s increasing wildfire activity and smoke distribution.',
    nasaResponse: 'Real-time satellite data helps track fire progression and air quality impacts.',
    impact: 'Early detection and monitoring saves lives and property.',
    technology: 'MODIS and VIIRS active fire detection',
    year: '2018-present',
    image: 'https://www.cpr.org/cdn-cgi/image/width=3840,quality=75,format=auto/https://wp-cpr.s3.amazonaws.com/uploads/2025/01/AP25008142636991.jpg',
    sourceLink: 'https://earthobservatory.nasa.gov/images/78971/wildfires-in-california',
    x: 15,
    y: 35
  },
  {
    id: 'japan-tsunami',
    name: 'Japan Tsunami',
    coordinates: { lat: 38.2682, lng: 140.8694 },
    type: 'earthquake',
    title: 'Japan Tsunami Response',
    description: 'NASA satellites assessed the 2011 earthquake and tsunami damage.',
    nasaResponse: 'Rapid satellite imagery helped coordinate international relief efforts.',
    impact: 'Critical damage assessment for emergency response.',
    technology: 'SAR and optical satellite imaging',
    year: '2011',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    sourceLink: 'https://earthobservatory.nasa.gov/images/49621/japan-earthquake-and-tsunami',
    x: 80,
    y: 35
  },
  {
    id: 'amazon-deforestation',
    name: 'Amazon Deforestation',
    coordinates: { lat: -3.4653, lng: -62.2159 },
    type: 'climate',
    title: 'Amazon Rainforest Monitoring',
    description: 'NASA tracks deforestation and carbon impacts in the Amazon.',
    nasaResponse: 'Long-term satellite monitoring reveals deforestation trends and climate impacts.',
    impact: 'Data informs conservation efforts and policy decisions.',
    technology: 'Landsat and MODIS forest monitoring',
    year: '2000-present',
    image: 'https://proarbmagazine.com/wp-content/uploads/2014/07/amazon1.jpg',
    sourceLink: 'https://earthobservatory.nasa.gov/images/145988/tracking-amazon-deforestation-from-above',
    x: 30,
    y: 55
  },
  {
    id: 'horn-africa-drought',
    name: 'Horn of Africa Drought',
    coordinates: { lat: 2.0469, lng: 45.3182 },
    type: 'drought',
    title: 'East Africa Drought Crisis',
    description: 'NASA monitors severe drought conditions affecting millions in East Africa.',
    nasaResponse: 'GRACE and MODIS data track water scarcity and vegetation health.',
    impact: 'Early warning systems help humanitarian organizations respond.',
    technology: 'GRACE groundwater monitoring and MODIS vegetation tracking',
    year: '2020-present',
    image: 'https://images.theconversation.com/files/423336/original/file-20210927-17-1epj9zk.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=1356&h=668&fit=crop',
    sourceLink: 'https://www.undrr.org/resource/horn-africa-floods-and-drought-2020-2023-forensic-analysis',
    x: 55,
    y: 48
  },
  {
    id: 'india-floods',
    name: 'India Monsoon Floods',
    coordinates: { lat: 20.5937, lng: 78.9629 },
    type: 'flood',
    title: 'India Flood Monitoring',
    description: 'NASA tracks monsoon flooding across South Asia.',
    nasaResponse: 'Satellite data helps predict and respond to seasonal flooding.',
    impact: 'Improved disaster preparedness and response.',
    technology: 'MODIS and TRMM precipitation monitoring',
    year: '2018-present',
    image: 'https://live-production.wcms.abc-cdn.net.au/efdfada7f6fbfb4056eb142ba981fe54?impolicy=wcms_crop_resize&cropH=576&cropW=1023&xPos=0&yPos=0&width=862&height=485',
    sourceLink: 'https://earthobservatory.nasa.gov/images/92669/before-and-after-the-kerala-floods',
    x: 68,
    y: 42
  },
  {
    id: 'greenland-ice',
    name: 'Greenland Ice Sheet',
    coordinates: { lat: 72.0, lng: -40.0 },
    type: 'climate',
    title: 'Greenland Ice Melt Monitoring',
    description: 'NASA tracks accelerating ice loss from Greenland\'s ice sheet.',
    nasaResponse: 'ICESat and GRACE measure ice mass changes and sea level contributions.',
    impact: 'Critical data for understanding sea level rise.',
    technology: 'ICESat laser altimetry and GRACE mass measurements',
    year: '2002-present',
    image: 'https://svs.gsfc.nasa.gov/vis/a030000/a031100/a031156/gris_with_vel_black_2023-11_print.jpg',
    sourceLink: 'https://www.earthobservatory.nasa.gov/images/5597/greenland-melt-zones',
    x: 35,
    y: 10
  }
];

const getLocationColor = (type: string) => {
  switch (type) {
    case 'hurricane': return '#3b82f6'; // blue
    case 'wildfire': return '#f97316'; // orange
    case 'drought': return '#eab308'; // yellow
    case 'flood': return '#1d4ed8'; // dark blue
    case 'earthquake': return '#6b7280'; // gray
    case 'climate': return '#10b981'; // green
    default: return '#a855f7'; // purple
  }
};

const getLocationIcon = (type: string) => {
  switch (type) {
    case 'hurricane': return Wind;
    case 'wildfire': return Sun;
    case 'drought': return Sun;
    case 'flood': return Waves;
    case 'earthquake': return AlertTriangle;
    case 'climate': return TreePine;
    default: return MapPin;
  }
};

export function Globe3D({ onLocationSelect }: Globe3DProps) {
  const globeEl = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedLocation, setSelectedLocation] = useState<NASALocation | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize the globe
    const globe = Globe()
      (containerRef.current)
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png')
      .width(containerRef.current.clientWidth)
      .height(500)
      .pointsData(nasaLocations)
      .pointLat((d: any) => d.coordinates.lat)
      .pointLng((d: any) => d.coordinates.lng)
      .pointColor((d: any) => getLocationColor(d.type))
      .pointAltitude(0.01)
      .pointRadius(0.8)
      .pointLabel((d: any) => `
        <div style="
          background: rgba(0,0,0,0.9);
          padding: 12px;
          border-radius: 8px;
          color: white;
          max-width: 250px;
          border: 2px solid ${getLocationColor(d.type)};
        ">
          <strong style="color: ${getLocationColor(d.type)}; font-size: 14px;">${d.title}</strong><br/>
          <span style="font-size: 12px; color: #d1d5db;">${d.year}</span><br/>
          <span style="font-size: 11px; color: #9ca3af; margin-top: 4px; display: block;">${d.description}</span>
        </div>
      `)
      .onPointClick((point: any) => {
        const location = point as NASALocation;
        setSelectedLocation(location);
        onLocationSelect(location);
        
        // Animate camera to point
        globe.pointOfView({
          lat: location.coordinates.lat,
          lng: location.coordinates.lng,
          altitude: 1.8
        }, 1000);
      })
      .pointsMerge(false)
      .atmosphereColor('#3b82f6')
      .atmosphereAltitude(0.25);

    // Set initial point of view - much more zoomed out to see full Earth centered
    globe.pointOfView({ lat: 0, lng: 0, altitude: 2.5 });

    // Disable auto-rotation - Earth will be static
    globe.controls().autoRotate = false;
    globe.controls().autoRotateSpeed = 0;
    globe.controls().enableZoom = true;
    globe.controls().enablePan = false;

    globeEl.current = globe;

    // Handle window resize
    const handleResize = () => {
      if (globeEl.current && containerRef.current) {
        globeEl.current.width(containerRef.current.clientWidth);
      }
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      if (globeEl.current) {
        // Clean up globe resources
        globeEl.current = null;
      }
    };
  }, [onLocationSelect]);

  return (
    <div className="w-full h-full">
      <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20 h-full">
        <h3 className="text-xl font-bold text-white mb-4">🌍 Interactive 3D Earth Monitor</h3>
        
        {/* Globe Container */}
        <div 
          id="earth-canvas"
          ref={containerRef} 
          className="w-full h-[500px] rounded-lg overflow-hidden flex items-center justify-center bg-black"
        />

        {/* Selected Location Info */}
        {selectedLocation && (
          <Card className={`p-4 mt-4 bg-white/10 border-white/20`}>
            <div className="flex items-center gap-3 mb-3">
              {(() => {
                const Icon = getLocationIcon(selectedLocation.type);
                return <Icon className="w-5 h-5 text-white" />;
              })()}
              <h4 className="text-white font-bold">{selectedLocation.title}</h4>
              <Badge className="bg-white/20 text-white text-xs">
                {selectedLocation.year}
              </Badge>
            </div>
            
            <p className="text-gray-300 text-sm mb-3">
              {selectedLocation.description}
            </p>
            
            <div className="grid grid-cols-1 gap-3 text-xs">
              <div>
                <span className="text-blue-400 font-medium">NASA Response: </span>
                <span className="text-gray-300">{selectedLocation.nasaResponse}</span>
              </div>
              
              <div>
                <span className="text-green-400 font-medium">Impact: </span>
                <span className="text-gray-300">{selectedLocation.impact}</span>
              </div>
              
              <div>
                <span className="text-purple-400 font-medium">Technology: </span>
                <span className="text-gray-300">{selectedLocation.technology}</span>
              </div>
            </div>
          </Card>
        )}

        {/* Legend */}
        <div className="mt-4">
          <h5 className="text-white font-medium mb-2">NASA Disaster Response Types:</h5>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { type: 'hurricane', label: 'Hurricanes', icon: Wind },
              { type: 'wildfire', label: 'Wildfires', icon: Sun },
              { type: 'flood', label: 'Floods', icon: Waves },
              { type: 'drought', label: 'Droughts', icon: Sun },
              { type: 'earthquake', label: 'Earthquakes', icon: AlertTriangle },
              { type: 'climate', label: 'Climate', icon: TreePine },
            ].map(({ type, label, icon: Icon }) => (
              <div key={type} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: getLocationColor(type) }}
                />
                <Icon className="w-3 h-3 text-gray-400" />
                <span className="text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-gray-400 text-xs mt-4 space-y-1">
          <p>🌐 <strong>Drag to rotate</strong> the Earth and explore different regions</p>
          <p>📍 <strong>Click markers</strong> to learn how NASA monitors disasters worldwide</p>
          <p>🔍 <strong>Scroll to zoom</strong> in and out for better views</p>
        </div>
      </Card>
    </div>
  );
}
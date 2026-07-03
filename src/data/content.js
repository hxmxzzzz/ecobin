import {
  FiAlertTriangle, FiWind, FiHeart, FiTruck, FiClock, FiMapPin,
  FiActivity, FiBell, FiNavigation, FiBarChart2, FiPieChart, FiFileText,
  FiSmartphone, FiHome, FiShield, FiZap,
} from 'react-icons/fi'
import {
  PiBuildingApartmentDuotone, PiFactoryDuotone, PiHospitalDuotone,
  PiStorefrontDuotone, PiStudentDuotone, PiCityDuotone, PiTreeDuotone,
  PiRecycleDuotone, PiDropDuotone, PiSolarPanelDuotone, PiBrainDuotone,
  PiCameraDuotone, PiLinkDuotone, PiDroneDuotone,
} from 'react-icons/pi'

export const problems = [
  { icon: FiAlertTriangle, title: 'Overflowing Bins', text: 'Bins sit full for days before anyone notices, spilling onto streets and sidewalks.' },
  { icon: FiWind, title: 'Pollution', text: 'Uncollected waste breaks down in the open, releasing odour and airborne contaminants.' },
  { icon: FiHeart, title: 'Health Hazards', text: 'Rotting waste draws pests and disease vectors into residential areas.' },
  { icon: FiTruck, title: 'Fuel Waste', text: 'Trucks drive fixed routes regardless of what\'s actually full, burning fuel on empty stops.' },
  { icon: FiClock, title: 'Poor Collection', text: 'Manual scheduling means the same problem bins get skipped, week after week.' },
  { icon: FiMapPin, title: 'Traffic Delays', text: 'Collection vehicles idle through congestion, slowing every other stop on the route.' },
]

export const workflow = [
  { title: 'Smart Bin', text: 'A sensor-equipped bin is deployed on-site.' },
  { title: 'Sensors Monitor Waste', text: 'Ultrasonic sensors track fill level in real time.' },
  { title: 'Cloud Dashboard', text: 'Fill data streams to a live operations dashboard.' },
  { title: 'System Detects Full Bins', text: 'Thresholds trigger automatic collection flags.' },
  { title: 'Optimized Route Generated', text: 'Only bins that need it are added to the route.' },
  { title: 'Collection Completed', text: 'Crews clear flagged bins in the shortest path.' },
  { title: 'Bin Becomes Available', text: 'Status resets and monitoring continues.' },
]

export const features = [
  { icon: FiActivity, title: 'Real-Time Monitoring', text: 'Live fill-level data streamed from every connected bin, updated continuously.' },
  { icon: FiBell, title: 'Smart Alerts', text: 'Threshold-based notifications reach operators before a bin overflows.' },
  { icon: FiNavigation, title: 'Route Optimization', text: 'Collection paths are recalculated around what actually needs emptying.' },
  { icon: FiBarChart2, title: 'Live Dashboard', text: 'A single operations view across bins, routes, and crews.' },
  { icon: FiPieChart, title: 'Waste Analytics', text: 'Fill patterns and volumes tracked by zone, day, and bin type.' },
  { icon: FiFileText, title: 'Environmental Reports', text: 'Automated CO₂ and fuel-saving summaries for stakeholders.' },
  { icon: FiSmartphone, title: 'Smart Notifications', text: 'Push updates to field teams the moment a route changes.' },
  { icon: FiShield, title: 'City Management', text: 'Multi-zone oversight for municipal and enterprise operators.' },
]

export const howSteps = [
  'Waste enters bin',
  'Sensor detects fill level',
  'Data updates instantly',
  'Bin reaches threshold',
  'Collection task generated',
  'Driver follows optimized route',
  'Bin emptied',
]

export const targetUsers = [
  { icon: PiCityDuotone, title: 'Municipal Corporations' },
  { icon: FiTruck, title: 'Waste Management Companies' },
  { icon: PiBuildingApartmentDuotone, title: 'Smart City Authorities' },
  { icon: FiHome, title: 'Residential Communities' },
  { icon: PiStudentDuotone, title: 'Universities' },
  { icon: PiStorefrontDuotone, title: 'Shopping Malls' },
  { icon: PiHospitalDuotone, title: 'Hospitals' },
  { icon: PiFactoryDuotone, title: 'Industries' },
]

export const benefits = [
  { icon: PiTreeDuotone, title: 'Cleaner Environment', text: 'Fewer overflow events mean less waste in open air.' },
  { icon: FiZap, title: 'Lower Fuel Costs', text: 'Trucks only travel where they\'re actually needed.' },
  { icon: FiWind, title: 'Less Pollution', text: 'Timely collection cuts decomposition and odour.' },
  { icon: FiActivity, title: 'Smart Monitoring', text: 'Every bin reports its own status, all the time.' },
  { icon: FiTruck, title: 'Improved Efficiency', text: 'Crews clear more ground in fewer hours.' },
  { icon: PiCityDuotone, title: 'Cleaner Communities', text: 'Neighbourhoods stay liveable between collections.' },
  { icon: PiBuildingApartmentDuotone, title: 'Smart Cities', text: 'One data layer across every district.' },
  { icon: FiClock, title: 'Time Saving', text: 'Less guesswork, shorter routes, faster days.' },
]

export const futureEnhancements = [
  { icon: PiBrainDuotone, title: 'AI Waste Prediction', text: 'Forecast fill rates before they happen.' },
  { icon: PiCameraDuotone, title: 'Computer Vision Detection', text: 'Classify waste type from on-bin cameras.' },
  { icon: FiSmartphone, title: 'Citizen Mobile App', text: 'Let residents report and track nearby bins.' },
  { icon: PiTreeDuotone, title: 'Carbon Footprint Tracking', text: 'Per-zone emissions saved, reported automatically.' },
  { icon: PiRecycleDuotone, title: 'Smart Recycling Assistant', text: 'Sort guidance at the point of disposal.' },
  { icon: PiSolarPanelDuotone, title: 'Solar Powered Bins', text: 'Off-grid sensors powered entirely on-site.' },
  { icon: PiLinkDuotone, title: 'IoT Integration', text: 'Open protocol for third-party city systems.' },
  { icon: PiDroneDuotone, title: 'Drone Monitoring', text: 'Aerial sweeps for hard-to-reach zones.' },
  { icon: PiDropDuotone, title: 'Blockchain Waste Tracking', text: 'Tamper-proof chain of custody, bin to facility.' },
]

export const galleryItems = [
  { title: 'Smart Garbage Bin', tag: 'Hardware' },
  { title: 'City Street Deployment', tag: 'Field' },
  { title: 'Control Room', tag: 'Operations' },
  { title: 'Waste Collection Truck', tag: 'Fleet' },
  { title: 'IoT Fill Sensors', tag: 'Hardware' },
  { title: 'Live Analytics Dashboard', tag: 'Software' },
]

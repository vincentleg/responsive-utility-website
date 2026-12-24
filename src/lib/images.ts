import type { ImageMetadata } from 'astro';
import facadeTeal from '../assets/photos/facade-night-teal.jpg';
import facadeWindows from '../assets/photos/facade-night-windows.jpg';
import hospital from '../assets/photos/hospital-facade.jpg';
import hospitalDusk from '../assets/photos/hospital-dusk.jpg';
import rooftopCooling from '../assets/photos/rooftop-cooling-units.jpg';
import pylon from '../assets/photos/grid-pylon-dusk.jpg';
import substation from '../assets/photos/substation.jpg';
import solar from '../assets/photos/solar-array.jpg';
import industry from '../assets/photos/industrial-plant.jpg';
import rooftops from '../assets/photos/city-rooftops.jpg';
import parisMist from '../assets/photos/paris-mist.jpg';
import ev from '../assets/photos/ev-charging.jpg';
import lab from '../assets/photos/research-lab.jpg';
import switchboard from '../assets/photos/switchboard.jpg';
import technician from '../assets/photos/technician-measure.jpg';
import heatMap from '../assets/photos/heat-map-paris.jpg';
import nightLights from '../assets/photos/nasa-night-lights-mediterranean.jpg';
import blackMarble from '../assets/photos/nasa-black-marble-europe.jpg';

/** Every photograph used on the site. Provenance and licences: ASSETS.md */
export const IMAGES = {
  facadeTeal,
  facadeWindows,
  hospital,
  hospitalDusk,
  rooftopCooling,
  pylon,
  substation,
  solar,
  industry,
  rooftops,
  parisMist,
  ev,
  lab,
  switchboard,
  technician,
  heatMap,
  nightLights,
  blackMarble,
} satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof IMAGES;
export const img = (key: string): ImageMetadata => IMAGES[key as ImageKey] ?? IMAGES.facadeTeal;

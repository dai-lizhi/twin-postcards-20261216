// The four postcard pairs, in the order they are played. Difficulty rises:
// more differences, less time, and the changes get quieter.
import { alpine } from './scenes/alpine.js';
import { bakery } from './scenes/bakery.js';
import { reef } from './scenes/reef.js';
import { observatory } from './scenes/observatory.js';

export const SCENES = [alpine, bakery, reef, observatory];

export const TOTAL_DIFFS = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);

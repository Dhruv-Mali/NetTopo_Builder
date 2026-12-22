import {parseGeneric} from './generic';import type {Neighbor} from './types';export function parsePaloAlto(s:string):Neighbor[]{return parseGeneric(s).map(n=>({...n,vendor:'Palo Alto'}));}

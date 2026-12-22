import {parseGeneric} from './generic';import type {Neighbor} from './types';export function parseArista(s:string):Neighbor[]{return parseGeneric(s).map(n=>({...n,vendor:'Arista'}));}

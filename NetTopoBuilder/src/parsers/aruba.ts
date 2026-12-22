import {parseGeneric} from './generic';import type {Neighbor} from './types';export function parseAruba(s:string):Neighbor[]{return parseGeneric(s).map(n=>({...n,vendor:'Aruba/HPE'}));}

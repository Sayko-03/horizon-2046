import {rooms} from './exhibits.js'
export const initialProgress={visited:[],fragments:[],answers:{},seen:[],narrative:[]}
export function unlock(p){return rooms.every((_,i)=>p.fragments.includes(i)&&p.visited.includes(i))}
export function addUnique(list,id){return list.includes(id)?list:[...list,id]}
export const questions=[
['Which technology transformed image recognition in 2012?',['Deep learning','Steam engines','Analog television'],0],
['Which vaccine technology is featured in the historical archive?',['Solar cells','mRNA','GPS'],1],
['What does the Paris Agreement address?',['Space travel','Ocean navigation','Climate change'],2],
['Which observatory launched in 2021?',['James Webb','Hubble','Voyager 1'],0],
['What is a goal of open educational resources?',['Restrict learning','Expand access to learning','Replace all teachers'],1],
['What powers a wind turbine?',['Moving air','Coal','Uranium'],0],
['What stores energy in a battery electric car?',['Steam tank','Rechargeable battery','Diesel tank'],1],
['What can energy-efficient buildings reduce?',['Daylight','Accessibility','Resource consumption'],2]]
export const memories=['Intelligence is a tool for human potential.','Health innovations matter when everyone can benefit.','The planet is a shared responsibility.','Exploration begins with curiosity.','Knowledge grows when it is shared.','Energy should serve people without exhausting the planet.','Mobility connects communities.','Cities can be designed for both people and nature.']
export function loadProgress(storage=globalThis.localStorage){try{const p=JSON.parse(storage.getItem('horizon-progress-v1'));return {...initialProgress,...(p||{}),narrative:Array.isArray(p?.narrative)?p.narrative:[]}}catch{return initialProgress}}

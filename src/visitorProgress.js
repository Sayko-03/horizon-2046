export const initialProgress={visited:[],fragments:[],answers:{},seen:[]}
export function unlock(p){return p.fragments.length===5&&p.visited.length===5}
export function addUnique(list,id){return list.includes(id)?list:[...list,id]}
export const questions=[
['Which technology transformed image recognition in 2012?',['Deep learning','Steam engines','Analog television'],0],
['Which vaccine technology is featured in the historical archive?',['Solar cells','mRNA','GPS'],1],
['What does the Paris Agreement address?',['Space travel','Ocean navigation','Climate change'],2],
['Which observatory launched in 2021?',['James Webb','Hubble','Voyager 1'],0],
['What is a goal of open educational resources?',['Restrict learning','Expand access to learning','Replace all teachers'],1]]
export const memories=['Intelligence is a tool for human potential.','Health innovations matter when everyone can benefit.','The planet is a shared responsibility.','Exploration begins with curiosity.','Knowledge grows when it is shared.']
export function loadProgress(){try{const p=JSON.parse(localStorage.getItem('horizon-progress-v1'));return {...initialProgress,...(p||{})}}catch{return initialProgress}}

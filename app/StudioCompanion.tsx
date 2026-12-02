"use client";
import {useEffect,useRef} from 'react';
export default function StudioCompanion(){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{const container=host.current;if(!container)return;
 const element=document.createElement('atollingo-companion');element.setAttribute('app','english');container.replaceChildren(element);
 if(!document.getElementById('atollingo-companion-script')){const script=document.createElement('script');script.id='atollingo-companion-script';script.type='module';script.src='/learning3d/companion.js';document.head.append(script);}
 return()=>{container.replaceChildren();};},[]);
 return <div ref={host}/>;
}

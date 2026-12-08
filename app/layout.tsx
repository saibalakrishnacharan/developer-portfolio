import type { Metadata } from 'next';
import './globals.css';
import {profile} from './data';
export const metadata:Metadata={title:{default:`${profile.shortName} | Full Stack Engineer`,template:`%s | ${profile.shortName}`},description:'Senior full stack engineer — Python/FastAPI, NestJS, Angular, AWS and GenAI. Explore Data Explorer, cloud and AI case studies.',...(profile.siteUrl?{metadataBase:new URL(profile.siteUrl)}:{}),openGraph:{title:`${profile.shortName} | Engineering Portfolio`,description:'Python/FastAPI, NestJS, cloud and AI engineering case studies.',type:'website'},robots:{index:true,follow:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
import type { Metadata } from 'next';
import './globals.css';
import {profile} from './data';
export const metadata:Metadata={title:{default:`${profile.shortName} | Full Stack Engineer`,template:`%s | ${profile.shortName}`},description:'Full stack, AWS cloud and AI engineering portfolio. Explore professional experience and technical case studies.',...(profile.siteUrl?{metadataBase:new URL(profile.siteUrl)}:{}),openGraph:{title:`${profile.shortName} | Engineering Portfolio`,description:'Full stack, cloud and AI engineering case studies.',type:'website'},robots:{index:true,follow:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
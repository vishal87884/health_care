import React, { ReactNode } from 'react';
import { 
  Wind, ShieldAlert, Coffee, Sparkles, Sun, GlassWater, 
  Eye, MonitorOff, Droplets, Moon, AlertCircle, Zap, Monitor 
} from 'lucide-react';

// Type definition taaki TS errors na aayein
export interface WellnessPoint {
  title: string;
  desc: string;
  icon: ReactNode;
}

export const SKIN_CARE_POINTS: WellnessPoint[] = [
  {
    title: "AC & Skin Dehydration",
    desc: "Office AC hawa se nami kheench leta hai, jisse skin dry aur dull ho jati hai. Apni desk par ek hydrating face mist aur moisturizer zaroor rakhein.",
    icon: <Wind size={24} className="text-pink-500" />,
  },
  {
    title: "HEV (Blue Light) Protection",
    desc: "Laptop screens se nikalne wali blue light skin aging ko fast karti hai. Indoor hone ke bawajood broad-spectrum sunscreen ka use karein.",
    icon: <ShieldAlert size={24} className="text-rose-600" />,
  },
  {
    title: "Caffeine & Breakouts",
    desc: "Zyada tea/coffee peene se body dehydrate hoti hai, jisse acne aur dark circles badhte hain. Har cup coffee ke baad 2 glass pani peeyein.",
    icon: <Coffee size={24} className="text-orange-600" />,
  },
  {
    title: "Constant Phone Touching",
    desc: "Phone ki screen par bahut bacteria hote hain jo call ke waqt skin par transfer hote hain. Phone sanitize karein ya hands-free use karein.",
    icon: <Sparkles size={24} className="text-amber-500" />,
  },
  {
    title: "Stress & Inflammation",
    desc: "Work deadlines ka stress 'Cortisol' badhata hai, jo skin par rashes aur puffiness lata hai. 5 minute ka deep breathing break zaroori hai.",
    icon: <Sun size={24} className="text-yellow-600" />,
  },
  {
    title: "Desk Snacks & Sugar",
    desc: "Canteen ke biscuits aur sugary snacks skin elasticity khatam karte hain. Inki jagah almonds ya fruits ko apna partner banayein.",
    icon: <GlassWater size={24} className="text-blue-500" />,
  },
];

export const EYE_CARE_POINTS: WellnessPoint[] = [
  {
    title: "Digital Eye Strain (20-20-20 Rule)",
    desc: "Lamba screen time aankhon ko thaka deta hai. Har 20 minute mein, 20 feet door kisi cheez ko 20 seconds tak dekhein.",
    icon: <Eye size={24} className="text-blue-500" />,
  },
  {
    title: "Blue Light Exposure",
    desc: "Monitors aur Phones se nikalne wali blue light neend aur retina par asar dalti hai. Blue-cut glasses ya Night Mode ka use karein.",
    icon: <MonitorOff size={24} className="text-indigo-600" />,
  },
  {
    title: "Dry Eyes & AC Air",
    desc: "AC ki hawa aankhon ki nami sokh leti hai. Baar-baar palkein jhapkayein (blink) aur zaroorat pade toh lubricating drops use karein.",
    icon: <Droplets size={24} className="text-cyan-500" />,
  },
  {
    title: "Inadequate Lighting",
    desc: "Andhere kamre mein bright screen ka use na karein. Office lighting aisi honi chahiye jo screen par glare (chamak) paida na kare.",
    icon: <Sun size={24} className="text-amber-500" />,
  },
  {
    title: "Late Night Scrolling",
    desc: "Sone se 1 ghanta pehle screens band kar dein. Isse Melatonin level maintain rehta hai aur aankhon ko deep rest milta hai.",
    icon: <Moon size={24} className="text-purple-600" />,
  },
  {
    title: "Caffeine & Dehydration",
    desc: "Zyada caffeine se aankhon mein dryness badhti hai. Coffee ki jagah pani ka intake badhayein taaki tissues hydrate rahein.",
    icon: <Coffee size={24} className="text-emerald-600" />,
  },
];

export const HAIR_CARE_POINTS: WellnessPoint[] = [
  {
    title: "AC Environment & Dehydration",
    desc: "Office mein 8-9 ghante AC mein rehne se scalp ki nami khatam ho jati hai. Din bhar pani peena aur hydrating serum lagana na bhoolein.",
    icon: <Droplets size={24} className="text-cyan-500" />,
  },
  {
    title: "Stress & High Caffeine",
    desc: "Work stress aur zyada coffee se cortisol badhta hai, jo hair fall ka bada karan hai. Caffeine ki jagah Green Tea ya Nuts try karein.",
    icon: <Coffee size={24} className="text-amber-600" />,
  },
  {
    title: "Screen Time & Sleep Debt",
    desc: "Blue light exposure aur kam neend se body recover nahi kar pati, jiska asar seedha baalo ki quality aur growth par dikhta hai.",
    icon: <Monitor size={24} className="text-slate-600" />,
  },
  {
    title: "Tight Professional Styles",
    desc: "Baalo ko rozana bahut tight bandhna 'Traction Alopecia' ka karan banta hai. Office mein baalo ko thoda loose rakhne ki koshish karein.",
    icon: <AlertCircle size={24} className="text-purple-500" />,
  },
  {
    title: "Canteen & Junk Food",
    desc: "Processed snacks baalo ki nutrition rok dete hain. Apni desk par protein-rich snacks jaise Makhana ya Dry Fruits zaroor rakhein.",
    icon: <Zap size={24} className="text-orange-500" />,
  },
  {
    title: "Sedentary Lifestyle",
    desc: "Lambi sitting se blood circulation kam hota hai. Scalp tak nutrition pahunchane ke liye thodi der ka 'Inversion Method' ya walk zaroori hai.",
    icon: <Wind size={24} className="text-indigo-500" />,
  },
];

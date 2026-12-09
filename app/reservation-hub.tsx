import {useState} from "react";
import {ExternalLink,Music2} from "lucide-react";
import StudioAvailability from "./studio-availability";
import BookingCandidates from "./booking-candidates";
import type {Poll} from "@/lib/schedule";
const studios=[
 {id:"246-nagoya",name:"スタジオ246 NAGOYA",links:[{label:"公式サイト・予約案内",url:"https://widewindows.com/studios/stud-nagoya/"}]},
 {id:"reflect-imaike",name:"リフレクトスタジオ 今池店",links:[{label:"公式サイト・予約案内",url:"https://reflectstudio.jp/imaike/"}]},
 {id:"reflect-shinsakae",name:"リフレクトスタジオ 新栄店",links:[{label:"公式サイト・予約案内",url:"https://reflectstudio.jp/shinsakae/"}]},
 {id:"jz-studio",name:"J’z Studio",links:[{label:"公式サイト・予約案内",url:"https://www.jzstudio.com/"}]},
 {id:"blue-monkey",name:"BlueMonkeyスタジオ",links:[{label:"予約・空き状況",url:"https://studi-ol.com/shop/689"},{label:"公式お問い合わせ",url:"https://blue-monkey.jp/contact/"}]},
];
export default function ReservationHub({profile,onLogin,polls}:{polls:Poll[];profile:{id:string;name:string}|null;onLogin:()=>void}){
 const [selectedStudio,setSelectedStudio]=useState(studios[0].id);
 const [place,setPlace]=useState(()=>new URLSearchParams(location.search).get("place")==="studio"?"studio":"room");
 function select(value:string){setPlace(value);const url=new URL(location.href);if(value==="studio")url.searchParams.set("place","studio");else url.searchParams.delete("place");history.replaceState(null,"",url.pathname+url.search);}
 return <div className="reservation-hub"><div className="reservation-place-switch" role="group" aria-label="予約する場所"><button type="button" aria-pressed={place==="room"} onClick={()=>select("room")}>部室</button><button type="button" aria-pressed={place==="studio"} onClick={()=>select("studio")}>スタジオ</button></div>{place==="room"?<BookingCandidates polls={polls} loggedIn={!!profile}/>:<section className="studio-directory"><div className="room-heading"><span><Music2 size={24}/></span><div><h1>スタジオを選ぶ</h1><p>バンド練習で使うスタジオの候補</p></div></div><p className="studio-guide">公式サイトで空き状況の確認・予約ができます。</p><label className="studio-picker">スタジオを選択<select aria-label="スタジオを選択" value={selectedStudio} onChange={e=>setSelectedStudio(e.target.value)}>{studios.map(studio=><option key={studio.id} value={studio.id}>{studio.name}</option>)}</select></label><div className="studio-cards compact-studio">{studios.filter(studio=>studio.id===selectedStudio).map(studio=><article className="studio-card" key={studio.id}><div className="studio-name"><span><Music2 size={21}/></span><h2>{studio.name}</h2></div><StudioAvailability studio={studio.id} loggedIn={!!profile} onLogin={onLogin}/><div className="studio-links">{studio.links.map((link,i)=><a key={link.url} className={i===0?"primary":"quiet"} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${studio.name}の${link.label}（新しいタブ）`}>{link.label}<ExternalLink size={16}/></a>)}</div></article>)}</div></section>}</div>;
}

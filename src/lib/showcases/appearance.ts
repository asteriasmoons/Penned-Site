import { documentFonts } from "../../../vendor/penned-showcase-reader/index.mjs";
export type ShowcaseAppearance = { scheme?: "light"|"dark"; font?: string; coverImage?: string; backdrop?: string; paper?: string; ink?: string; theme?: "custom"|"lunarClouds"|"neonCode" };
export function showcaseAppearance({scheme="dark",font="rounded",theme,backdrop:customBackdrop,paper:customPaper,ink:customInk,coverImage}:ShowcaseAppearance={}) {
  const light=scheme==="light";
  const themes={custom:["#0A0B0B","#191B1F"],lunarClouds:["#07080A","#2A1D44"],neonCode:["#041314","#140923"]};
  const ink=customInk??(theme?(theme==="lunarClouds"?"#8FE9FF":"#FFFFFF"):light?"#211D29":"#F7F7F7");
  const paper=customPaper??(theme?"#000000":light?"#FFFFFF":"#242424");
  const backdrop=customBackdrop??(theme?"linear-gradient(135deg,"+themes[theme].join(",")+")":light?"#F4F1F8":"#343434");
  const family=documentFonts[font]||documentFonts.rounded;
  return {coverImage,scheme:theme?"dark":scheme,font,backdrop,paper,ink,styles:Object.entries({
    "--vellix-primary-text":ink,"--vellix-font-family":family,"--vellix-neutral-rgb":light&&!theme?"33,29,41":"255,255,255",
    "--vellix-secondary-text":light&&!theme?"#686171":"#9B9B9F","--vellix-link-color":light&&!theme?"#7833BC":"#8FE9FF",
    "--vellix-property-accent":light&&!theme?"#7955A0":"#B59AD9","--vellix-table-default-header":light&&!theme?"#E7DEF2":"#066DB0",
    "--showcase-paper":paper,"--showcase-backdrop":backdrop
  }).map(([k,v])=>k+":"+v).join(";")};
}

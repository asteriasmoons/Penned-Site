import catalogue from "../../../vendor/penned-showcase-reader/icons.json" with { type: "json" };
import { renderPublicContent } from "../../../vendor/penned-showcase-reader/index.mjs";
const icons = catalogue as Record<string,string>;
export function showcaseIcon(name: string): string | undefined {
  return Object.hasOwn(icons,name) ? icons[name] : undefined;
}
export function renderShowcase(content: Record<string,unknown>[]) {
  return renderPublicContent({content:{type:"doc",content},media:[]},{
    iconURL:showcaseIcon,
    mediaURL:()=>{throw new Error("Showcases must use local demonstration assets");},
    allowFollowLinkedContent:false
  });
}

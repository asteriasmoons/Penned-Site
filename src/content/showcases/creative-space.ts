export const creativeSpace = {
  title:"My Creative Space",
  content:[
    {type:"paragraph",content:[{type:"text",text:"A place for the little things, the big ideas, and everything beautiful in between."}]},
    {type:"heading",attrs:{level:2},content:[{type:"text",text:"Where ideas begin"}]},
    {type:"paragraph",content:[{type:"text",text:"Every wonderful creation starts somewhere. Sometimes with a plan, sometimes with a question, and sometimes with a little curiosity."}]},
    {type:"heading",attrs:{level:3},content:[{type:"text",text:"Things I'm dreaming up"}]},
    {type:"bulletList",content:["Start a creative journal","Collect inspiration","Make something beautiful"].map(text=>({type:"listItem",content:[{type:"paragraph",content:[{type:"text",text}]}]}))}
  ]
};

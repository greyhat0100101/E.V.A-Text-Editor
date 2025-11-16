
function execCmd(c){document.execCommand(c);}
function execCmdValue(c,v){document.execCommand(c,false,v);}
function insertImage(){let u=prompt("URL:"); if(u) execCmdValue('insertImage',u);}
function saveDoc(){localStorage.setItem("doc",editor.innerHTML);}
function loadDoc(){let c=localStorage.getItem("doc"); if(c) editor.innerHTML=c;}

async function checkSpelling(){
  const t=editor.innerText;
  const r=await fetch("https://api.languagetool.org/v2/check",{
    method:"POST",
    headers:{"Content-Type":"application/x-www-form-urlencoded"},
    body:`text=${encodeURIComponent(t)}&language=es`
  });
  highlight(await r.json());
}

function highlight(d){
  let html=editor.innerHTML;
  results.innerHTML="<h3>Correcciones:</h3>";
  d.matches.forEach(m=>{
    if(!m.replacements.length) return;
    let w=m.context.text.substr(m.context.offset,m.context.length);
    let r=m.replacements[0].value;
    html=html.replace(new RegExp(w,"gi"),`<span class='error' onclick='replaceWord(this,"${r}")'>${w}</span>`);
    results.innerHTML+=`<div><b>${w}</b> → ${r} <button onclick='replaceByText("${w}","${r}")'>Reemplazar</button></div>`;
  });
  editor.innerHTML=html;
}
function replaceWord(el,r){el.outerHTML=r;}
function replaceByText(w,r){editor.innerHTML=editor.innerHTML.replace(new RegExp(w,"gi"),r);}

async function autoReplace(){
  const t=editor.innerText;
  const r=await fetch("https://api.languagetool.org/v2/check",{
    method:"POST",
    headers:{"Content-Type":"application/x-www-form-urlencoded"},
    body:`text=${encodeURIComponent(t)}&language=es`
  });
  const d=await r.json();
  let f=t;
  [...d.matches].reverse().forEach(m=>{
    if(m.replacements.length){
      let w=m.context.text.substr(m.context.offset,m.context.length);
      let rr=m.replacements[0].value;
      f=f.replace(new RegExp(w,"gi"),rr);
    }
  });
  editor.innerText=f;
}

function exportPDF(){
  const {jsPDF}=window.jspdf;
  const d=new jsPDF();
  const lines=d.splitTextToSize(editor.innerText,180);
  d.text(lines,10,10);
  d.save("documento.pdf");
}

async function exportDocx(){
  const t=editor.innerText;
  const {Document,Packer,Paragraph}=window.docx;
  const doc=new Document({sections:[{children:t.split("\n").map(l=>new Paragraph(l))}]});
  const blob=await Packer.toBlob(doc);
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="documento.docx";
  a.click();
}

// Read the first worksheet of a standard, unencrypted XLSX inventory workbook.
async function workbookRows(file) {
  if(file.size>20000000)throw Error('File too large');
  const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer);
  const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true),decode=b=>new TextDecoder().decode(b);
  let end=bytes.length-22;
  while(end>=0&&u32(end)!==0x06054b50)end--;
  if(end<0)throw Error('Invalid workbook');
  const files=new Map();
  for(let i=0,p=u32(end+16);i<u16(end+10);i++){
    if(u32(p)!==0x02014b50)throw Error('Invalid directory');
    const n=u16(p+28),offset=u32(p+42),start=offset+30+u16(offset+26)+u16(offset+28);
    files.set(decode(bytes.subarray(p+46,p+46+n)),{start,size:u32(p+20),method:u16(p+10)});
    p+=46+n+u16(p+30)+u16(p+32);
  }
  async function xml(path){
    const {start,size,method}=files.get(path);
    let stream=new Blob([bytes.subarray(start,start+size)]).stream();
    if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
    else if(method!==0)throw Error('Unsupported ZIP');
    const reader=stream.getReader(),parts=[];
    let total=0;
    for(;;){
      const {value,done}=await reader.read();if(done)break;
      if((total+=value.length)>24000000){reader.cancel();throw Error('Sheet too large')}
      parts.push(value);
    }
    const doc=new DOMParser().parseFromString(await new Blob(parts).text(),'application/xml');
    if(doc.querySelector('parsererror'))throw Error('Invalid sheet');
    return doc;
  }
  const tags=(node,name)=>Array.from(node.getElementsByTagNameNS('*',name));
  const text=node=>tags(node,'t').map(t=>t.textContent).join('');
  const strings=files.has('xl/sharedStrings.xml')?tags(await xml('xl/sharedStrings.xml'),'si').map(text):[];
  const sheet=tags(await xml('xl/workbook.xml'),'sheet')[0];
  const id=sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||sheet.getAttribute('r:id');
  const rel=tags(await xml('xl/_rels/workbook.xml.rels'),'Relationship').find(r=>r.getAttribute('Id')===id);
  const path=new URL(rel.getAttribute('Target'),'file:///xl/workbook.xml').pathname.slice(1);
  return tags(await xml(path),'row').map(row=>{
    const values=[];
    for(const cell of tags(row,'c')){
      const letters=cell.getAttribute('r').match(/^[A-Z]+/)[0];
      const col=[...letters].reduce((a,c)=>26*a+c.charCodeAt(0)-64,0)-1;
      if(col>255)continue;
      const type=cell.getAttribute('t'),raw=tags(cell,'v')[0]?.textContent;
      values[col]=type==='s'?strings[Number(raw)]:type==='inlineStr'?text(cell):raw;
    }
    return values;
  }).filter(row=>row.some(v=>v!=null&&v!==''));
}
function csvRows(source){
  const rows=[];let quoted=false,row=[],field='';
  for(let i=0;i<=source.length;i++){
    const c=source[i]??'\n';
    if(c==='"'){
      if(quoted&&source[i+1]==='"'){field+='"';i++}else quoted=!quoted;
    }else if(!quoted&&(c===','||c==='\n'||c==='\r')){
      row.push(field.trim());field='';
      if(c!==','){if(row.some(Boolean))rows.push(row);row=[]}
    }else field+=c;
  }
  if(quoted)throw Error('Unclosed quote');
  return rows;
}

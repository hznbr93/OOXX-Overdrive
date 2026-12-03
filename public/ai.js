// Deterministic board evaluation; never consumes the game's random events.
(function(root){
const N=11, dirs=[[1,0],[0,1],[1,1],[-1,1]], lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]], other=p=>p==='O'?'X':'O';
function plan(s,config){
 const p='X', q='O', shape=new Set(s.shape), free=s.shape.filter(i=>!s.b[i]&&!(s.blocks[i]>s.step)), own=s.shape.filter(i=>s.b[i]?.owner===p), foe=s.shape.filter(i=>s.b[i]?.owner===q), life=config.life;
 if(s.over||(s.area===null?s.chooser:s.turn)!==p)return [];
 if(s.area===null){let best=-Infinity, choice; for(let i=0;i<9;i++)if(!s.macro[i]){let score=(i===4?5:i%2===0?3:1);for(const l of lines.filter(l=>l.includes(i))){let a=l.filter(j=>s.macro[j]===p).length,b=l.filter(j=>s.macro[j]===q).length;if(!b)score+=a===2?100:8*a;if(!a)score+=b===2?120:7*b;}if(score>best){best=score;choice=i}}return [['choose',choice]];}
 const windows=[];for(const i of shape){let x=i%N,y=Math.floor(i/N);for(const [dx,dy] of dirs){let w=[];for(let k=0;k<5;k++){let u=x+k*dx,v=y+k*dy;if(u<0||u>=N||v<0||v>=N||!shape.has(v*N+u))break;w.push(v*N+u)}if(w.length===5)windows.push(w)}}
 function evaluate(b){let aWin=false,bWin=false,score=0;for(const w of windows){let a=0,c=0,al=0,cl=0;for(const i of w){let t=b[i];if(t?.owner===p){a++;al+=Math.min(3,t.expire-s.n[p])}else if(t?.owner===q){c++;cl+=Math.min(3,t.expire-s.n[q]-1)}}if(a===5)aWin=true;if(c===5)bWin=true;if(!c&&a)score+=[0,2,12,85,650,0][a]+al*.6;if(!a&&c)score-=[0,2,15,110,1100,0][c]+cl*.6;}if(aWin)return 1000000;if(bWin)return -1000000;return score;}
 function bestOptions(b,type,first=null){let opts=[];const occupied=s.shape.filter(i=>b[i]), empties=s.shape.filter(i=>!b[i]&&!(s.blocks[i]>s.step));const put=(i,j,fn,bonus=0)=>{let next=b.slice();fn(next);opts.push({score:evaluate(next)+bonus,actions:j===null?[['cell',i]]:[['cell',i],['cell',j]]})};
 if(type===0)for(const i of occupied.filter(i=>b[i].owner===q))put(i,null,n=>n[i]=null);
 if(type===1){for(const i of first===null?occupied:[first])for(const j of occupied)if(i!==j)put(i,j,n=>{[n[i],n[j]]=[n[j],n[i]]});if(first!==null)opts.forEach(o=>o.actions.shift());}
 if(type===2)for(const i of occupied.filter(i=>b[i].owner===p))put(i,null,n=>n[i]={owner:p,expire:s.n[p]+life});
 if(type===3)for(const i of empties)put(i,null,()=>{},windows.filter(w=>w.includes(i)&&w.filter(j=>b[j]?.owner===q).length===4).length*900);
 if(type===4)for(const i of empties)put(i,null,n=>n[i]={owner:p,expire:s.n[p]+1});
 return opts.sort((a,b)=>b.score-a.score)[0]||{score:evaluate(b),actions:[]};}
 if(s.pending)return bestOptions(s.b,s.pending.type,s.pending.first).actions;
 let candidates=[];for(const i of free){for(const from of [null,...(s.n[p]>=2?own.filter(j=>Math.abs(i%N-j%N)+Math.abs(Math.floor(i/N)-Math.floor(j/N))===1):[])]){let b=s.b.slice();if(from!==null)b[from]=null;b[i]={owner:p,expire:s.n[p]+life};let score=evaluate(b);if(s.item?.pos===i){let type=s.item.type;if(type===5)score=evaluate(s.b)<-700?500:-250;else if(type<5)score=bestOptions(b,type).score;else score+=4;}score+=from===null?3:0;candidates.push({score,actions:from===null?[['cell',i]]:[['cell',from],['cell',i]]});}}
 if(config.difficulty==='hard'){for(const c of candidates){const dest=c.actions.at(-1)[1],from=c.actions.length>1?c.actions[0][1]:null,b=s.b.slice();if(from!==null)b[from]=null;b[dest]={owner:p,expire:s.n[p]+life};if(s.item?.pos===dest||c.score>=1000000)continue;let worst=Infinity;for(const j of free){if(b[j])continue;let next=b.slice();next[j]={owner:q,expire:s.n[q]+life+1};worst=Math.min(worst,evaluate(next))}if(Number.isFinite(worst))c.score=c.score*.35+worst*.65;}}
 candidates.sort((a,b)=>b.score-a.score);if(config.difficulty==='easy'&&candidates.length>1&&Math.random()<.55)return candidates[Math.floor(Math.random()*candidates.length)].actions;return candidates[0]?.actions||[['pass']];
}
root.ooxxAI=plan;if(typeof module!=='undefined')module.exports=plan;
})(typeof globalThis!=='undefined'?globalThis:this);

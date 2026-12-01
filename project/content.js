// 所有研究文字、素材、數據可優先在此修改。
window.DRAMA = {
 episodes:['序幕','短劇如何走進日常？','觀看心理','短劇的生產面','付費與風險'],
 interviews:Array.from({length:10},(_,i)=>({name:`受訪者 ${String(i+1).padStart(2,'0')}`,done:i<4,quote:'',profile:''})),
 time:[['停滯',''],['拖延',''],['侵蝕','']],
 traits:[['情感真實性',''],['敘事投入',''],['演算法個人化','']],
 visual:[['影像',''],['標記',''],['結構性',''],['高資訊密度','']],
 attention:[['第二螢幕',''],['假定為假',''],['默會寬容','']],
 chart:{demo:true,items:[{label:'類別 A',value:65,explanation:'類別 A 的數據解釋待補'},{label:'類別 B',value:42,explanation:'類別 B 的數據解釋待補'},{label:'類別 C',value:83,explanation:'類別 C 的數據解釋待補'},{label:'類別 D',value:54,explanation:'類別 D 的數據解釋待補'}]},
 covers:Array.from({length:70},(_,i)=>`assets/cover-${String(i+1).padStart(3,'0')}.jpg`),
 genres:[{name:'玄幻',color:'#efad75',titles:['逆天修行','一念成神','仙途歸來','萬界之門']},{name:'言情',color:'#e9a3b0',titles:['心動那一刻','重逢之後','偏偏遇見你','契約之戀']},{name:'逆襲（示意）',color:'#c5d9a1',titles:['重啟人生','歸來的王者','翻轉命運','一夜逆襲']},{name:'懸疑（示意）',color:'#9cc9d5',titles:['消失的記憶','深夜謎局','真相之外','最後的線索']}],
 process:[['IP文本的拆解與策劃',''],['依固定敘事節奏進行編排',''],['人工把關與調整AI產製圖片及影片（抽卡）',''],['依後臺數據進行調整','']],
 ecosystem:[['平台方',''],['頭部製作公司',''],['中小型工作室',''],['個人創作者','']],
 challenges:[['非傳統意義上的藝術創作',''],['能否產出有持久影響力的作品？','']],
 payments:[['每週扣款',''],['先低後高的扣款方式',''],['客服無法解決與停卡','']],
 fraud:[['模仿短劇形式',''],['無障礙權限與弱勢族群風險','']]
};

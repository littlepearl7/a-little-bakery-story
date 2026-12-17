import assert from 'node:assert/strict';
import { createServer } from 'vite';
const storage = new Map();
globalThis.localStorage = { getItem:k=>storage.get(k)||null, setItem:(k,v)=>storage.set(k,v), removeItem:k=>storage.delete(k) };
const vite = await createServer({server:{middlewareMode:true},optimizeDeps:{noDiscovery:true,include:[]},appType:'custom'});
try {
 const {displayText,normalizeProfile}=await vite.ssrLoadModule('/src/profile.js');
 const store=await vite.ssrLoadModule('/src/store.js');
 const {STORY}=await vite.ssrLoadModule('/src/story.js');
 const p=normalizeProfile({surname:'顾',givenName:'星',nickname:''});
 assert.deepEqual(p,{surname:'顾',givenName:'星',nickname:'星星'});
 assert.equal(displayText('林暖：念念，欢迎来到林记烘焙。',p),'顾暖：星星，欢迎来到顾记烘焙。');
 store.reset(); store.state.profile=p;store.save();store.state.profile={surname:'林',givenName:'念',nickname:'念念'};
 assert(store.load());assert.equal(displayText('林念'), '顾星');
 store.reset();assert.equal(store.state.profile.surname,'顾');
 store.state.played=['EVT_PROLOGUE_01','EVT_TUTORIAL_END'];store.state.month=36;store.state.day=5;store.state.dayPhase='closing';store.state.phase='playing';store.queue.events.splice(0);
 Object.assign(store.state,{reputation:100,brand:100,shopLevel:4,customOrders:99,storeCount:6});
 store.closeDay('waste');
 const ids=store.queue.events.map(x=>x.id);
 assert(ids.includes('EVT_M36_MAIN'));assert(ids.indexOf('EVT_M36_MAIN')<ids.findIndex(x=>x.startsWith('EVT_FINAL_')));
 const mom=STORY.find('EVT_MOM_M01');store.state.phase='playing';store.state.momBond=20;
 store.finishEvent(mom);const bond=store.state.momBond;store.finishEvent(mom);assert.equal(store.state.momBond,bond);
 store.reset();store.state.month=5;store.state.customAtM5=false;store.rollOrders();assert(store.state.orders[0].specialM5);assert.equal(store.state.orders[0].type,'定制');
 console.log('✓ 自定义姓名、存档、结局顺序、奖励去重及 M5 定制订单通过');
} finally {await vite.close();}

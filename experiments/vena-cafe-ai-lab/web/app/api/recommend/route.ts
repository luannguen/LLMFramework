import { NextRequest, NextResponse } from "next/server";
import model from "../../../lib/model.json";
type Snapshot={order_age_minutes:number;promised_in_minutes:number;beverage_item_count:number;food_item_count:number;customisation_count:number;channel_code:number;bar_queue_load:number;kitchen_queue_load:number;stock_ready:boolean;order_data_valid:boolean;needs_human_review:boolean;order_eligible:boolean};
type Node={prediction:string;feature?:string;threshold?:number;left?:Node;right?:Node};
const keys=["order_age_minutes","promised_in_minutes","beverage_item_count","food_item_count","customisation_count","channel_code","bar_queue_load","kitchen_queue_load"] as const;
function guard(x:Snapshot):string|null{
 if(!x.order_data_valid)return "NEEDS_REVIEW";if(!x.order_eligible)return "INELIGIBLE";if(!x.stock_ready||x.needs_human_review)return "NEEDS_REVIEW";
 for(const k of keys){const v=x[k];if(typeof v!=="number"||!Number.isFinite(v))return "NEEDS_REVIEW";}
 if(x.order_age_minutes<0||x.beverage_item_count<0||x.food_item_count<0||x.customisation_count<0||x.bar_queue_load<0||x.kitchen_queue_load<0)return "NEEDS_REVIEW";
 if(![0,1,2].includes(x.channel_code)||!Number.isInteger(x.channel_code)||!Number.isInteger(x.beverage_item_count)||!Number.isInteger(x.food_item_count)||!Number.isInteger(x.customisation_count))return "NEEDS_REVIEW";return null;
}
function predict(root:Node,x:Snapshot):string{let n=root;while(n.feature&&n.left&&n.right){const v=x[n.feature as keyof Snapshot] as number;n=v<=(n.threshold??0)?n.left:n.right;}return n.prediction;}
export async function POST(req:NextRequest){try{const x=await req.json() as Snapshot;const g=guard(x);if(g)return NextResponse.json({guard:g,traditional:{recommendation:g,source:"deterministic-guard",model_version:"not-invoked"},mini_model:{recommendation:g,source:"deterministic-guard",model_version:"not-invoked"},evidence_class:"SYNTHETIC"});const legacy=x.order_age_minutes>=22||x.promised_in_minutes<=0?"PREPARE_NOW":"KEEP_QUEUED";const learned=predict((model as {tree:Node}).tree,x);return NextResponse.json({guard:null,traditional:{recommendation:legacy,source:"traditional-baseline",model_version:"legacy-if-else-v1"},mini_model:{recommendation:learned,source:"mini-model",model_version:"v1.0.0 · CART depth 5"},evidence_class:"SYNTHETIC"});}catch{return NextResponse.json({error:"Dữ liệu đầu vào không hợp lệ."},{status:400});}}

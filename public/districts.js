// Project the shared model onto the 960 × 720 fallback city.
export function districtPlan({nodes,rows}){
 const plan={}
 for(const {id,row,column} of Object.values(nodes)){
  plan[id]=[(column+.5)*960/rows[row].length,165+row*494/(rows.length-1)]
 }
 return plan
}

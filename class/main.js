import { updateText } from "./main1.js";
const title = document.getElementById('text');
const b =document.getElementById('change');
b.addEventListener('click', ()=>{
    updateText(title,'New Text');
});
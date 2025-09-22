

const dropdowns= document.querySelectorAll(".select-container select");//it means .select-container tharwatha ichindhi valid ayyidhi(select).

for(let select of dropdowns){
    //bcoz,we have two selects in dropdowns.
    //so after filling all options in 1st select,it will go to 2nd select.
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;//INR,THB etc.
        
/*  The selected attribute is a boolean attribute.
     When present, it specifies that an option should be pre-selected when the page loads.
     The pre-selected option will be displayed first in the drop-down list.
    Tip: The selected attribute can also be set after the page loads, with a JavaScript.
*/
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";}
        select.append(newOption);
        
    }
}

function myflagLeft(event){
 let flagCouNameL=event.target.value;//INR,THB ,...(countrycodes)
 let currencyCode=countryList[flagCouNameL]; //IN (currencyCodes)
 //event.target returns whole <selec ...><option value="..">..<option>....</select> . 
 let setImgLink=(`https://flagsapi.com/${currencyCode}/flat/64.png`);
 let Img=document.querySelectorAll(".select-container img");
 //querySelectorAll() returns array of img.
 // so Img[0] means left img(1st img).
 //now, pasting image link in "src" attribute.
 Img[0].src=setImgLink;

 
}

function myflagRight(event){
    let flagCouNameR=event.target.value; //
    let currencyCode=countryList[flagCouNameR];
    let setImgLink=(`https://flagsapi.com/${currencyCode}/flat/64.png`);
    let Img=document.querySelectorAll(".select-container img");
    Img[1].src=setImgLink;
   }

let reverse=document.querySelector(".material-symbols-outlined");
reverse.addEventListener("click",
    function  ReverseFun(){
        let Img=document.querySelectorAll(".select-container img");
        let x=(Img[0].src)
        let y=(Img[1].src)
        Img[0].src=y
        Img[1].src=x

        let a=dropdowns[0].value
        let b=dropdowns[1].value
        dropdowns[0].value=b
        dropdowns[1].value=a    
    }
);



const fromCurr= dropdowns[0];//1st select
const toCurr=dropdowns[1];//2nd select
let btn=document.querySelector("form button")
btn.addEventListener("click",(event)=>{
    event.preventDefault();// bcoz, we used button type="submit".
    //event.preventDefault();// bcoz, we used button type="button".
    

    // const fun=async()=>{
    //     let response=await fetch('https://v6.exchangerate-api.com/v6/129d2ee6bd02bad150e3f01e/latest/USD')
    //    let result=await response.json();
    //      
    //      let AmountText = document.querySelector(".currentRate")
    //      AmountText.innerText= `${1}${fromCurr.value}=${result.conversion_rates[toCurr.value]}${toCurr.value}`
    //    }
    //    fun();

    function fun(){
        fetch(`https://v6.exchangerate-api.com/v6/129d2ee6bd02bad150e3f01e/latest/${fromCurr.value}`)
       .then((Response)=>{
        return Response.json()
       }).then((result)=>{
        let toCurrenyValue=result.conversion_rates[toCurr.value];//[] bcoz,conversion_rates is a array. [INR : 83.6, AUD : 23 ....]
        
        
        let Amv = document.querySelector('.AmountEnter input');//accessing input element
        let InputAmount=Amv.value;
        let totalAmv=InputAmount*toCurrenyValue;//multiplying (inputAmount) and (1unit value of conversion country) 

    
        let AmountText = document.querySelector(".currentRate")
        AmountText.innerText= `${InputAmount}${fromCurr.value}=${totalAmv}${toCurr.value}`
       });
    }
    fun()
})


   

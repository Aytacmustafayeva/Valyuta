const API_KEY = "2af5f95ea4aa5a1ebe3eea8d8aabf649"; 
let requestCount = Number(localStorage.getItem("requestCount") || 0);

const fromBtns = document.querySelectorAll(".currency-block:nth-child(1) button");
const toBtns = document.querySelectorAll(".currency-block:nth-child(2) button");
const fromInput = document.querySelector(".currency-block:nth-child(1) input");
const toInput = document.querySelector(".currency-block:nth-child(2) input");
const fromRate = document.querySelector(".currency-block:nth-child(1) .rate");
const toRate = document.querySelector(".currency-block:nth-child(2) .rate");

let fromCur = document.querySelector(".currency-block:nth-child(1) button.active")?.innerText || "RUB";
let toCur = document.querySelector(".currency-block:nth-child(2) button.active")?.innerText || "USD";
let typingTimer; 
let initialLoad = true;


function setActive(btns, btn) {
 btns.forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
}


fromBtns.forEach(btn => {
  btn.addEventListener("click", () => {
      if (fromCur !== btn.innerText) {
      fromCur = btn.innerText;
      setActive(fromBtns, btn);
      convert(); 
   }
  });
});

toBtns.forEach(btn => {
  btn.addEventListener("click", () => {
   if (toCur !== btn.innerText) {
     toCur = btn.innerText;
     setActive(toBtns, btn);
     convert(); 
  }
 });
});


fromInput.addEventListener("input", () => {
 clearTimeout(typingTimer);
 typingTimer = setTimeout(convert, 500); 
});


async function convert() {
 const amount = Number(fromInput.value);

 if (!amount || amount <= 0) { 
 toInput.value = ""; 
 fromRate.innerText = 1 ${fromCur} = ? ${toCur};
 toRate.innerText = 1 ${toCur} = ? ${fromCur};
 return;
 }

 if (requestCount >= 100) {
 alert("❌ Xəta: 100 sorğu limiti bitdi. Yenilənməyə qədər gözləyin.");
 return;
 }

 try {
 const url = https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCur}/${toCur}/${amount};
 const res = await fetch(url);


 if (!res.ok) {
 const errorData = await res.json();
  throw new Error(errorData.error_type || API status xətası: ${res.status});
}

 const data = await res.json();
    if (!initialLoad) { 
        requestCount++;
        localStorage.setItem("requestCount", requestCount);
    }
    initialLoad = false;
 toInput.value = data.conversion_result.toFixed(4);
 fromRate.innerText = 1 ${fromCur} = ${data.conversion_rate.toFixed(4)} ${toCur};
 toRate.innerText = 1 ${toCur} = ${(1 / data.conversion_rate).toFixed(4)} ${fromCur};

 } catch (e) {
 console.error("Valyuta Sorğusu Xətası:", e.message);
 alert(❌ Çevrilmə baş vermədi. Səbəb: ${e.message || "İnternet bağlantısını yoxlayın və ya API açarını yeniləyin."});
 }
}     
document.addEventListener('DOMContentLoaded', () => {
    convert();
});

const mylist = [
    "Resorses/Ads/Beige Modern Simple Elegant Brand Sale Instagram Story.png",
    "Resorses/Ads/Screenshot (105).png",
    "Resorses/Ads/Untitled design.png",
    "Resorses/Ads/library-of-congress-3ujfoSnBcI4-unsplash.jpg",
    "Resorses/Ads/sale-4571003_1280.png",
    "Resorses/Ads/social-media-1233873_1280.jpg"
];

window.onload = function(){

    const ad = document.getElementById("first_ad");
    const exitbutton = document.getElementById("exit");
    
    setTimeout(() => {
        ad.classList.add("open");
    },1000);

    exitbutton.addEventListener('click',() => {
        ad.classList.remove('open');
    });

    const ads = document.getElementById("rando_ads");
    const adimg = document.querySelector(".ad_imge2");
    const exit_button = document.getElementById("exit2");
    
    function getrandoimg(){
        const randamindex = Math.floor(Math.random() * mylist.length);
        return mylist[randamindex];
    }
    
    function showAd(){
        const randoAd = getrandoimg();
        adimg.src = randoAd;
        ads.classList.add("open");
    }
    
    function closeAd(){
        ads.classList.remove("open");
        setTimeout(showAd,10000);
    }

    setTimeout(showAd,10000);

    exit_button.addEventListener("click", closeAd);
};
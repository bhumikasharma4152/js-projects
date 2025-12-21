const users = [
  {
    name: "Bhumika Sharma",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    bio: "Focused mind, ambitious heart | Learning, building, and growing every day 🚀"
  },
  {
    name: "Digvijay Rajput",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    bio: "Loyal by nature | Calm thinker | Always got your back 🤝"
  },
  {
    name: "Riya Sharma",
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    bio: "Silent chaos in a loud world | Not for everyone ✨"
  },
  {
    name: "Aarav Mehta",
    pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    bio: "Dream big. Work quietly. Let success speak."
  },
  {
    name: "Neha Verma",
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    bio: "Coffee, confidence, and a little chaos ☕"
  },
  {
    name: "Kunal Singh",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    bio: "Tech enthusiast | Late night thinker | Code & chill 💻"
  },
  {
    name: "Ananya Patel",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    bio: "Soft heart, strong mindset 🌸"
  },
  {
    name: "Dev Sharma",
    pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    bio: "Gym. Goals. Growth. Repeat. 💪"
  },
  {
    name: "Sneha Kulkarni",
    pic: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    bio: "Simple living | High thinking 🌿"
  },
  {
    name: "Aditya Chauhan",
    pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    bio: "Observing more, speaking less."
  }
];
let cards=document.querySelector(".cards");
let inp=document.querySelector(".inp");
let noUser=document.querySelector(".noUser");
function showUsers(arr){
  noUser.classList.add("hidden");
  cards.querySelectorAll(".card").forEach(card=> card.remove());
    arr.forEach(function(user){
        // create card
        const card = document.createElement("div");
        card.classList.add("card");

        // image
        const img = document.createElement("img");
        img.src = user.pic;
        img.alt = "";
        img.classList.add("bg-img");

        // blurred layer
        const blurLayer = document.createElement("div");
        blurLayer.style.backgroundImage= `url(${user.pic})`;
        blurLayer.classList.add("blurred-layer");

        // content div
        const content = document.createElement("div");
        content.classList.add("content");

        // heading
        const h3 = document.createElement("h3");
        h3.textContent = user.name;

        // paragraph
        const p = document.createElement("p");
        p.textContent = user.bio;

        // append hierarchy
        content.appendChild(h3);
        content.appendChild(p);

        card.appendChild(img);
        card.appendChild(blurLayer);
        card.appendChild(content);
        
        cards.appendChild(card);
    })
}
showUsers(users);
inp.addEventListener("input",function(){
  const value=inp.value.toLowerCase().trim();  
  const newUsers=users.filter((user)=>
      user.name.toLowerCase().includes(value)
    );
    cards.querySelectorAll(".card").forEach(card=> card.remove());
    
    if(newUsers.length===0){
      noUser.classList.remove("hidden");
    }
    else{
      showUsers(newUsers);
    }
})

const btn = document.querySelector("button");
const para = document.querySelector(".joke");
const stat=document.querySelector(".status")
const getJoke = async () => {
  try{
  

    stat.TextContain="Fetching a Joke....";
    btn.disabled=true;
    para.TextContain="";
  let response = await fetch(
    "https://official-joke-api.appspot.com/random_joke" );
    if(!response.ok) throw new Error("Failed to get Jokes")
  let data = await response.json();
  para.textContent = `${data.setup}😆${data.punchline}`;
  stat.TextContain="";}

  catch(error){
    para.textContent ="😢 Could not fetch Joke. Please Try Again"
     stat.TextContain="";
    console.log(error);
  }
  finally{
    btn.disabled=false;
  }
};

btn.addEventListener("click", getJoke);

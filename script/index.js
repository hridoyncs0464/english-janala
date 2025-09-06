
const createElement = (arr) =>{
 const htmlElement = arr.map((el) => `<span class="btn">${el}</span>`);
return (htmlElement.join(" "));
};


const managespinner = (status) => {
    if(status == true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    } else {
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}






const LoadLessons = () => {

fetch("https://openapi.programming-hero.com/api/levels/all")

.then(res => res.json())
.then((json) => displayLesson(json.data))


};

 const removeActive = () => {
    const lessonButtons = document.querySelectorAll('.lesson-btn');
    // console.log(lessonButtons);
    lessonButtons.forEach(btn => btn.classList.remove("active"));
 };


const loadLevelWord = (id) => {
    managespinner(true);

    const url = ` https://openapi.programming-hero.com/api/level/${id} `;
        // console.log(url);
 

        fetch(url)
        .then((res) => res.json())
        .then((data) => {
             removeActive();// remove all active class 

             const clickBtn = document.getElementById(`lesson-btn-${id}`);
            //  console.log(clickBtn);
            clickBtn.classList.add("active");// add active class
            displayLevelWord(data.data);

        });
};
 
// {
//     "word": "Cautious",
//     "meaning": "সতর্ক",
//     "pronunciation": "কশাস",
//     "level": 2,
//     "sentence": "Be cautious while crossing the road.",
//     "points": 2,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "careful",
//         "alert",
//         "watchful"
//     ],
//     "id": 3
// }









const loadWordDetail =async (id) => {
    
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    
    const res =await fetch(url);
    const details = await res.json();
displayWordDetails(details.data);
    

}; 

const displayWordDetails = (word) => {
  console.log(word);

const detailsBox  = document.getElementById("details-container");
 detailsBox.innerHTML = `

   <div class="">
                <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>  :${word.pronunciation})</h2> 
           </div> 

             <div class="">
                <h2 class=" font-semibold text-[1.5rem] ">Meaning </h2>
                <p class="font-bangla text-[1.5rem] font-medium">${word.meaning}</p> 
           </div> 
             <div class="">
                <h2 class=" font-semibold text-[1.5rem] ">Example </h2>
                <p class=" text-[1.5rem] font-medium">${word.sentence}</p>
           </div>
           <div class="">
               <h2 class="font-bold">Synonym</h2>
              

             <div class=""> ${createElement(word.synonyms)}      </div>

           </div>

 `; 
 document.getElementById("word_modal").showModal();
}




const displayLevelWord = (words) => {
    // console.log(words);

    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if(words.length ==0){
    wordContainer.innerHTML = `
    
      <div class="font-bangla   text-center col-span-full py-[10px]"> 
      <img class="mx-auto" src="./assets/alert-error.png" />  
      <p class="text-[1rem] text-[#79716B] ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>  
          <h3 class="text-[#292524] text-[2rem] font-medium">নেক্সট Lesson এ যান</h3>    
     </div>  
     
    `;
        return; 
    }


// {
//     "id": 86,
//     "level": 1,
//     "word": "Milk",
//     "meaning": "দুধ",
//     "pronunciation": "মিল্ক"
// }

 
   words.forEach((word) =>{
// console.log(word);  
  
const card = document.createElement("div");
card.innerHTML = `  
  
<div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
    <h2 class="font-bold text-[2rem] ">${ word.word ? word.word : "শব্দ পাওয়া যায় নি"}</h2>
    <p class="text-[1.25rem] font-medium">Meaning / Pronounciation</p>
  <div class="font-bangla font-semibold text-[2rem] ">"${word.meaning  ? word.meaning : "শব্দের অর্থ   পাওয়া যায় নি" } / ${word.pronunciation ? word.pronunciation  : "উচ্চারণ  পাওয়া যায় নি" }"</div>
  <div class="flex justify-between items-center">
    <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
    <button class="btn bg-[#1A91FF]/10 hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
 
  </div> 
     </div>

`;
wordContainer.append(card);
   
 
   });

    managespinner(false);
    return;

};



const displayLesson = (lessons) => {
    
//1.get the container and empty it
const levelContainer = document.getElementById("level-container");
levelContainer.innerHTML = ""; 

//2.get into every lessons
for(let lesson of lessons){
// console.log(lesson);
//3.create Element 
const btnDiv  = document.createElement("div");
btnDiv.innerHTML = `
  
<button  id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-btn"> <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
         </button>  

 
`;
//4.append into container
levelContainer.append(btnDiv);
 

} 

};
LoadLessons();

document.getElementById("btn-search").addEventListener("click" , ()=>{

   

} )
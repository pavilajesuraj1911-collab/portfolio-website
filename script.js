// ⭐ GLOBAL RATING VALUE
let selectedRating = 0;

// ⭐ OPEN MODAL
function openModal(){
    const modal = document.getElementById("feedbackModal");
    if(modal){
        modal.style.display = "flex";
    } else {
        console.log("Modal not found");
    }
}

// ⭐ CLOSE MODAL
function closeModal(){
    const modal = document.getElementById("feedbackModal");
    if(modal){
        modal.style.display = "none";
    }
}

// ⭐ SELECT STAR
function rate(val){
    selectedRating = val;
    console.log("Rating selected:", selectedRating);

    const stars = document.querySelectorAll(".stars span");
    stars.forEach((s,i)=>{
        s.style.opacity = i < val ? "1" : "0.3";
    });
}

// ⭐ SUBMIT FEEDBACK
function submitFeedback(){

    const commentBox = document.getElementById("comment");
    const msg = document.getElementById("msg");

    if(!commentBox){
        alert("Comment box missing in HTML");
        return;
    }

    const comment = commentBox.value.trim();

    if(comment === ""){
        alert("Please enter feedback");
        return;
    }

    console.log("Sending:", selectedRating, comment);

    fetch("/saveFeedback",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            rating: selectedRating,
            comment: comment
        })
    })
    .then(res => {
        if(!res.ok){
            throw new Error("Server response not OK");
        }
        return res.json();
    })
    .then(data=>{
        console.log("Saved:", data);
        msg.innerText = "✅ Feedback saved!";
        commentBox.value="";
        selectedRating = 0;
    })
    .catch(err=>{
        console.error("Error:", err);
        msg.innerText = "❌ Server error!";
    });
}
window.addEventListener("scroll", ()=>{
    document.querySelectorAll(".card").forEach(card=>{
        const position = card.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if(position < screen - 100){
            card.style.opacity="1";
            card.style.transform="translateY(0)";
        }
    });
});
document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--x", e.clientX + "px");
    document.body.style.setProperty("--y", e.clientY + "px");
});
function openProject(type){
    const modal = document.getElementById("projectModal");
    const content = document.getElementById("projectContent");

    let report = "";

    if(type === "skin"){
        report = `
        <h2>Skin Cancer Detection using CNN</h2>

        <h4>Abstract</h4>
        <p>
        This project uses Convolutional Neural Networks (CNN) to detect
        melanoma from skin lesion images. The system predicts the severity
        level and assists in early diagnosis.
        </p>

        <h4>Objective</h4>
        <p>
        To build an AI-powered medical assistance system capable of
        identifying skin cancer with high accuracy.
        </p>

        <h4>Technologies Used</h4>
        <p>Python, TensorFlow, CNN, OpenCV, HTML, CSS</p>

        <h4>Key Features</h4>
        <ul>
            <li>Image Upload Interface</li>
            <li>Severity Prediction</li>
            <li>User Authentication System</li>
            <li>Medical Report Output</li>
        </ul>

        <h4>Outcome</h4>
        <p>
        Achieved high accuracy model with real-time prediction capability.
        </p>
        `;
    }

    if(type === "billing"){
        report = `
        <h2>Retail Billing System</h2>

        <h4>Abstract</h4>
        <p>
        A complete billing software that automates invoice generation
        and sends bills directly to customer email.
        </p>

        <h4>Objective</h4>
        <p>
        To simplify retail shop billing operations using a digital system.
        </p>

        <h4>Technologies Used</h4>
        <p>Python, MySQL, SMTP Email Integration</p>

        <h4>Key Features</h4>
        <ul>
            <li>Automatic Invoice Generation</li>
            <li>Email Bill Delivery</li>
            <li>Database Storage</li>
            <li>Customer Record Management</li>
        </ul>

        <h4>Outcome</h4>
        <p>
        Reduced manual errors and improved billing efficiency.
        </p>
        `;
    }

    if(type === "clinic"){
        report = `
        <h2>Viva Clinic Website</h2>

        <h4>Abstract</h4>
        <p>
        A responsive website developed for a medical clinic to
        manage appointments and provide patient information.
        </p>

        <h4>Objective</h4>
        <p>
        To build a user-friendly healthcare website with booking functionality.
        </p>

        <h4>Technologies Used</h4>
        <p>HTML, CSS, JavaScript</p>

        <h4>Key Features</h4>
        <ul>
            <li>Responsive Design</li>
            <li>Online Appointment Booking</li>
            <li>Service Listing</li>
            <li>Contact Integration</li>
        </ul>

        <h4>Outcome</h4>
        <p>
        Improved online presence and appointment management.
        </p>
        `;
    }

    content.innerHTML = report;
    modal.style.display = "flex";
}

function closeProject(){
    document.getElementById("projectModal").style.display = "none";
}
function searchContent(){

let input = document.getElementById("searchInput").value.toLowerCase();

let sections = document.querySelectorAll("section");

sections.forEach(section => {

let text = section.innerText.toLowerCase();

if(text.includes(input)){
section.style.display="block";
}
else{
section.style.display="none";
}

});

}
function toggleChat(){
let chat = document.getElementById("chatbot");

if(chat.style.display === "block"){
chat.style.display = "none";
}else{
chat.style.display = "block";
}
}

function showAnswer(num){

let answer="";

if(num==1){
answer="This project is a personal portfolio website developed using HTML, CSS, JavaScript and Node.js to showcase my skills, projects and achievements.";
}

if(num==2){
answer="The technologies used are HTML for structure, CSS for styling, JavaScript for interactivity, and Node.js with Express for backend functionality.";
}

if(num==3){
answer="Pages are connected using anchor tags in the navigation bar. Each link loads another HTML page.";
}

if(num==4){
answer="Node.js is used to create the backend server that handles requests such as saving feedback.";
}

if(num==5){
answer="User feedback is stored in a JSON file using the Node.js file system module.";
}

if(num==6){
answer="CSS is used to design the layout, colors, animations and responsive appearance of the website.";
}

if(num==7){
answer="The search feature uses JavaScript to compare the entered keyword with the content of each section and display matching results.";
}

if(num==8){
answer="Express is a Node.js framework used to build web servers and handle API requests.";
}

if(num==9){
answer="The purpose of this portfolio is to present my academic achievements, projects, skills and experience in an interactive way.";
}

if(num==10){
answer="This project combines frontend design with backend functionality including feedback storage and interactive features.";
}

document.getElementById("chatAnswer").innerHTML=answer;

}
function toggleTheme(){

const body = document.body;

body.classList.toggle("light-mode");

let btn = document.getElementById("themeToggle");

if(body.classList.contains("light-mode")){
btn.innerHTML="☀️";
}else{
btn.innerHTML="🌙";
}

}
let recognition;

function startVoice(){

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if(!SpeechRecognition){
alert("Speech recognition not supported in this browser. Use Chrome.");
return;
}

recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

recognition.start();

document.getElementById("voiceBtn").innerText="Listening...";

recognition.onresult = function(event){

let text = event.results[0][0].transcript.toLowerCase();

console.log("User said:", text);

let response = "Sorry, I did not understand.";

if(text.includes("project")){
response = "This portfolio project showcases my skills, education, experience and achievements using web technologies.";
}

else if(text.includes("skills")){
response = "My skills include Python, HTML, CSS, JavaScript, MySQL and Machine Learning.";
}

else if(text.includes("education")){
response = "I completed BSc Computer Science at Fatima College and currently pursuing MCA at Kumaraguru College of Technology.";
}

else if(text.includes("experience")){
response = "I worked as an online tutor and freelance project developer.";
}

else if(text.includes("certificate")){
response = "I have certificates in AI Essentials from Google, Data Analytics from IBM and Cloud Computing from Swayam.";
}

else if(text.includes("who are you")){
response = "I am Pavila Jose J, an MCA student passionate about technology and software development.";
}

speak(response);

document.getElementById("voiceBtn").innerText="🎤 Ask Me";

recognition.stop();
};

recognition.onerror = function(){
document.getElementById("voiceBtn").innerText="🎤 Ask Me";
recognition.stop();
};

}

function speak(text){

let speech = new SpeechSynthesisUtterance();

speech.text = text;
speech.lang = "en-US";
speech.volume = 1;
speech.rate = 1;
speech.pitch = 1;

window.speechSynthesis.speak(speech);

}
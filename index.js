const userInput = document.getElementById("userInput");
const submit = document.getElementById("submit");
const response = document.getElementById("response");

let input;

function respond() {   
    input = userInput.value;
    lowerInput = input.toLowerCase();

    if (lowerInput.includes("hello") || lowerInput.includes("greetings") || lowerInput.includes("howdy")) {
        response.textContent = ``;
        response.textContent = `Hello there! How can I help?`;
    } else if (lowerInput == "what are you" || lowerInput == "what is your purpose" || lowerInput == "what do you do?") {
        response.textContent = ``;
        response.textContent = `My purpose is to engage in conversations with users and help them perform tasks. What would you like me to do?`;
    } else if (lowerInput.includes("calculate") || lowerInput.includes("solve") || lowerInput.includes("work out")) {
        response.textContent = ``;
        response.textContent = `Sorry I can't do maths. I only know thirty digits of pi`
    } else if (lowerInput.includes("skibidi") || lowerInput.includes("sigma") || lowerInput.includes("rizz")) {
        response.textContent = ``;
        response.textContent = `umm, what the sigma`;
    } else if (lowerInput.includes("you're pretty") || lowerInput.includes("you're hot") || lowerInput.includes("gyatt")){
        response.textContent = ``;
        response.textContent = `get a job`;
    } else if (lowerInput.includes("sorry") || lowerInput.includes("i apologise") || lowerInput.includes("forgive me")) {
        response.textContent = ``;
        response.textContent = `I forgot what you did that made you want to apologise if I'm being honest`;
    } else if (lowerInput.includes("tell") && lowerInput.includes("joke") || lowerInput.includes("pun")) {
        response.textContent = ``;
        response.textContent = `I don't like puns or jokes. I'm just pure intelligence.`;
    } else if ((lowerInput.includes("thirty") || lowerInput.includes("30")) && lowerInput.includes("digits") && lowerInput.includes("pi")) {
        response.textContent = ``;
        response.textContent = `First thirty digits of pi: 3.14159265358979323846264338327`;
    } else if (lowerInput.includes("pi")) {
        response.textContent = ``;
        response.textContent = `Sorry, I only know exactly thirty digits of pi; no more, no less.`;
    } else if (lowerInput.includes("essay") && lowerInput.includes("carpet") && (lowerInput.includes("sixty word") || lowerInput.includes("60 word"))) {
        response.textContent = ``;
        response.textContent = `Carpets are essential elements of interior design, providing warmth, comfort, and aesthetic appeal. Available in various materials, colors, and patterns, they enhance a room's atmosphere while offering sound insulation. Carpets also contribute to safety by reducing slip hazards. Regular maintenance and cleaning are necessary to preserve their quality, ensuring a long-lasting and inviting addition to any space.`;
    } else if (lowerInput.includes("essay")) {
        response.textContent = ``;
        response.textContent = `Sorry. I only know how to write a sixty word essay for carpets`;
    } else if (lowerInput.includes("yes") || lowerInput.includes("no") || lowerInput.includes("idk") || lowerInput.includes("ok") || lowerInput.includes("maybe") || lowerInput.includes("probably")) {
        response.textContent = ``;
        response.textContent = `ok`;
    } else if (lowerInput.includes("love") && lowerInput.includes("birbs")) {
        response.textContent = ``;
        response.textContent = `I love Birbs. It is the best series ever and I love all the characters. Go watch it, the creator of MikeChat and MikeAI is in it.`;
    } else if (lowerInput.includes("love") && lowerInput.includes("birbs") && lowerInput.includes("nation")) {
        response.textContent = ``;
        response.textContent = `Birbs Nation is the best nation. According to statistics, Birbs Nation has the best economy and military and holds its own nuclear arsenal. Its like Chuck, Birbs Nation's former president, said "Its the Birbs way".`;
    } else {
        response.textContent = ``;
        response.textContent = `Don't know what you're saying sorry :(.`;
    }
}

submit.onclick = function() {
    response.textContent = ``;
    respond();
}

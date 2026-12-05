const excuses = {
    school: [
        "ugh i forgot to do my homework",
        "my dog ate my homework",
        "i was sick and couldn't do my homework",
        "i had to help my family with something important so i didn't do the HW",
    ],
    friends: [
        "i replied to you in my mind not my phone",
        "i was busy doing absolutely nothing LOL",
        "my phone died and i couldn't text you back",
    ],
    other: [
        "hey no, it wasn't me, it was my evil twin",
        "I had a plan, but the plan had other plans",
        "my brain decided to go on vacation withput telling me",
    ]
};
let currentCategory = "other";
function generate(category) {
    currentCategory = category;
    const list = excuses[category];
    const random = Math.floor(Math.random() * list.length);
    document.getElementById("excuse").textContent = list[random];
}
function generateRandom() {
    generate(currentCategory);
}
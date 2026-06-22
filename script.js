function scrollToGenerator() {
    document.getElementById("generator").scrollIntoView({
        behavior: "smooth"
    });
}

function generateRoadmap() {

    let level = document.getElementById("level").value;
    let hours = document.getElementById("hours").value;

    let roadmap = "";

    if(level === "Beginner"){
        roadmap =
        `
        Week 1 - UX Basics<br>
        Week 2 - Design Thinking<br>
        Week 3 - Wireframing<br>
        Week 4 - Figma & Prototyping
        `;
    }

    else if(level === "Intermediate"){
        roadmap =
        `
        Week 1 - Advanced Figma<br>
        Week 2 - User Research<br>
        Week 3 - Portfolio Building<br>
        Week 4 - Case Studies
        `;
    }

    else{
        roadmap =
        `
        Week 1 - Product Design<br>
        Week 2 - Design Systems<br>
        Week 3 - UX Strategy<br>
        Week 4 - Industry Projects
        `;
    }

    document.getElementById("result").innerHTML =
    `<h3>Your ${level} Roadmap (${hours} hrs/day)</h3><br>${roadmap}`;
}
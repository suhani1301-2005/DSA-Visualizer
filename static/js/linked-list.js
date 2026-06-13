// Linked List Data

let linkedList = [];

// Elements

const visualizationArea =
    document.getElementById("visualization-area");

const outputMessage =
    document.getElementById("output-message");

const nodeInput =
    document.getElementById("nodeValue");

const animationArea =
    document.getElementById("animation-area");


// Render Linked List

function animateInsert(value){

    const tempNode =
        document.createElement("div");

    tempNode.className = "temp-node";

    tempNode.textContent = value;

    animationArea.appendChild(tempNode);

    setTimeout(() => {

        tempNode.remove();

    }, 1000);
}

async function reverseLinkedList(){

    if(linkedList.length <= 1){
        return;
    }

    const nodes =
        document.querySelectorAll(".node");

    // Highlight all nodes one by one

    for(let i=0;i<nodes.length;i++){

        nodes[i].classList.add("reversing");

        await new Promise(resolve =>
            setTimeout(resolve,300)
        );

        nodes[i].classList.remove("reversing");
    }

    // Reverse array

    linkedList.reverse();

    renderLinkedList();

    outputMessage.textContent =
        "Linked List Reversed";
}

async function deleteNode(){

    const value = nodeInput.value;

    if(value === ""){
        return;
    }

    const nodes =
        document.querySelectorAll(".node");

    for(let i=0;i<nodes.length;i++){

        if(linkedList[i] == value){

            nodes[i].classList.add("deleting");

            await new Promise(resolve =>
                setTimeout(resolve,1000)
            );

            linkedList.splice(i,1);

            renderLinkedList();

            outputMessage.textContent =
                value + " deleted successfully";

            return;
        }
    }

    outputMessage.textContent =
        value + " not found";
}

async function searchNode(){

    const value = nodeInput.value;

    if(value === ""){
        return;
    }

    const nodes =
        document.querySelectorAll(".node");

    for(let i=0;i<nodes.length;i++){

        nodes[i].classList.add("searching");

        await new Promise(resolve =>
            setTimeout(resolve,700)
        );

        if(linkedList[i] == value){

            nodes[i].classList.remove("searching");

            nodes[i].classList.add("found");

            outputMessage.textContent =
                value + " found";

            return;
        }

        nodes[i].classList.remove("searching");
    }

    outputMessage.textContent =
        value + " not found";
}

function insertBeginning() {

    const value = nodeInput.value;

    if (value === "") {

        outputMessage.textContent =
            "Please enter a value";

        return;
    }

    animateInsert(value);

    setTimeout(() => {

        linkedList.unshift(value);

        renderLinkedList();

    }, 1000);

    outputMessage.textContent =
        `${value} inserted at beginning`;

    nodeInput.value = "";
}

function renderLinkedList() {

    if(linkedList.length === 0){
    animationArea.innerHTML = `
        <h1 style="color:white;">NULL</h1>
    `;
    return;
}

    let html = `
    <div class="list-container">

        <div class="pointer-box">
            <div class="pointer-label">HEAD</div>
            <div class="pointer-arrow">↓</div>
        </div>
    `;

    linkedList.forEach((value, index) => {

        const isLast = index === linkedList.length - 1;

        html += `
        <div class="node">

            <div class="node-data">
                ${value}
            </div>

            <div class="node-next">
                ${isLast ? "X" : "●"}
            </div>

        </div>
        `;

        if (!isLast) {
            html += `<div class="arrow">→</div>`;
        }
    });

    html += `
        <div class="pointer-box">
            <div class="pointer-label">TAIL</div>
            <div class="pointer-arrow">↓</div>
        </div>
    </div>
    `;

    animationArea.innerHTML = html;
}

const reverseBtn =
    document.getElementById("reverseBtn");

reverseBtn.addEventListener(
    "click",
    reverseLinkedList
);

const deleteBtn =
    document.getElementById("deleteBtn");

deleteBtn.addEventListener(
    "click",
    deleteNode
);


const searchBtn =
    document.getElementById("searchBtn");

searchBtn.addEventListener(
    "click",
    searchNode
);

const insertBeginningBtn =
    document.getElementById("insertBeginningBtn");
insertBeginningBtn.addEventListener(
    "click",
    insertBeginning
);

const insertEndBtn =
    document.getElementById("insertEndBtn");

insertEndBtn.addEventListener("click", () => {

    const value = nodeInput.value;

    if (value === "") {
        outputMessage.textContent =
            "Please enter a value";
        return;
    }

    animateInsert(value);

    setTimeout(() => {

    linkedList.push(value);

    renderLinkedList();

}, 1000);

    outputMessage.textContent =
        `${value} inserted at end`;

    nodeInput.value = "";
});


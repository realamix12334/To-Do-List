let search = document.querySelector("#search-form");
let list = document.querySelector("#item");
let addinput = document.querySelector("#add-form input");
let addbtn = document.querySelector("#add-form button");


list.addEventListener("click" , (e)=> {
    if (e.target.nodeName == "SPAN" && e.target.className == "title-btn") {
        e.target.parentNode.remove();
        if (list.children.length == 0) {
            let listMpyMag = document.createElement("div");
            listMpyMag.style.alignItems = "center";
            listMpyMag.style.color = "#333"
            listMpyMag.innerText = "doesnt have a list";
            listMpyMag.id = "MpityMag"
            list.appendChild(listMpyMag)
        }
    }

})


addbtn.addEventListener("click" , (e)=> {
    e.preventDefault();
    if (!addinput.value) {
        return
    }
    if (document.querySelector("#MpityMag")) {
        document.querySelector("#MpityMag").remove()
    }

    list.append(createList(addinput.value))
    addinput.value = ""
})


function createList (listitem) {
    let item = document.createElement("li")
    let title = document.createElement("span")
    let btn = document.createElement("span")
    item.className = "list"
    title.className = "title"
    title.innerText = listitem
    btn.className = "title-btn"
    btn.innerText = "Delete"
    item.appendChild(title)
    item.appendChild(btn)
    return item
}


search.addEventListener("input" , (e)=> {
    Array.from(list.children).forEach(element => {
    if (document.querySelector("#MpityMag")) {
        return
    }

    if (element.querySelector(".title").innerText.toLowerCase().includes(e.target.value.toLowerCase())) {
        element.style.display = "flex"
    }else {
        element.style.display = "none"
    }
    })
})
let container = document.querySelector(".container");

fetch("data.json")
.then(res => res.json())
.then(data => {
    for(let i = 0; i < data.length; i++){
        let div = document.createElement("div");
        div.classList.add("box");

        let img = document.createElement("img");
        img.src = data[i].logo;

        let h3 = document.createElement("h3");
        h3.textContent = data[i].name;

        let p = document.createElement("p");
        p.textContent = data[i].description;

        let h3_p = document.createElement("div");
        h3_p.append(h3,p)

        let up = document.createElement("div");
        up.classList.add("up");
        up.append(img, h3_p);

        let inpAc = document.createElement("input");
        inpAc.setAttribute("type","checkbox");
        inpAc.classList.add("toggle-checkbox");
        if(data[i].isActive) inpAc.checked = true;

        let labelDiv = document.createElement("div");
        labelDiv.classList.add("toggle-switch");

        let label = document.createElement("label");
        label.append(inpAc, labelDiv);

        let btnRemove = document.createElement("button");
        btnRemove.textContent = "Remove";
        btnRemove.classList.add("btnRemove");

        let bottom = document.createElement("div");
        bottom.classList.add("btnRemove_inpac");
        bottom.append(btnRemove, label);

        div.append(up, bottom);
        container.appendChild(div);

        // تحديث عند تغيير حالة التوجّل
        inpAc.addEventListener("change", () => {
    setTimeout(() => {
        updateFilter();
    }, 600);
});

        // حذف العنصر
        btnRemove.addEventListener("click", () => {
            div.remove();
            updateFilter();
        });
    }

    let btns = document.querySelectorAll("ul li button");
    let all = document.querySelector(".all");
    let active = document.querySelector(".active");
    let inactive = document.querySelector(".inactive");

    btns.forEach(el => {
        el.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("activet"));
            el.classList.add("activet");
            updateFilter();
        });
    });

    function updateFilter(){
        document.querySelectorAll(".box").forEach(box => {
            let input = box.querySelector("input");

            if(all.classList.contains("activet")){
                box.style.display = "flex";
            }

            if(active.classList.contains("activet")){
                box.style.display = input.checked ? "flex" : "none";
            }

            if(inactive.classList.contains("activet")){
                box.style.display = input.checked ? "none" : "flex";
            }
        });
    }
});
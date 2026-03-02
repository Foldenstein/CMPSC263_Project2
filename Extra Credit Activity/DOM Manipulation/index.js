document.getElementById("addButton").addEventListener("click", function () {
    const text = document.getElementById("textInput").value;
    if (text){
        const ol = document.getElementById("list");
        const li = document.createElement("li");
        
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        li.textContent = text;
        li.prepend(checkbox);
        ol.append(li);

        document.getElementById("textInput").value = "";        
    }
});

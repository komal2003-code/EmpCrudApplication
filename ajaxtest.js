let ajaxImpl = (str) => {
    let xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            let tableBody = document.getElementById("tblBody");
            tableBody.innerHTML = "";

            let jsonObj = JSON.parse(this.responseText);

            jsonObj.forEach((item, index) => {
                let row = document.createElement("tr");

                // Serial No.
                let column = document.createElement("td");
                column.innerHTML = index + 1;
                row.appendChild(column);

                // Name
                column = document.createElement("td");
                column.innerHTML = item.name;
                row.appendChild(column);

                // Email
                column = document.createElement("td");
                column.innerHTML = item.email;
                row.appendChild(column);

                // Contact
                column = document.createElement("td");
                column.innerHTML = item.contact;
                row.appendChild(column);

                // DELETE link
                column = document.createElement("td");
                column.innerHTML = `<a href='/delEmpById?eid=${item.empid}'>DELETE</a>`;
                row.appendChild(column);

                // UPDATE link
                column = document.createElement("td");
                column.innerHTML = `<a href='/update?eid=${item.empid}'>UPDATE</a>`;
                row.appendChild(column);

                tableBody.appendChild(row);
            });
        }
    };

    xhttp.open("GET", "/search?sd=" + encodeURIComponent(str), true);
    xhttp.send();
};

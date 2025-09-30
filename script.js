let taskName = document.getElementById('taskName');
let status_ = document.getElementsByName('status');
let submit = document.getElementById('submit');
let delAll = document.getElementById('delAll');
let del = document.getElementById('del');
let edit = document.getElementById('edit');
let delsec = document.getElementById('delsec');
let totalItems = document.getElementById('totalItems');
let upbtn = document.getElementById('upbtn');
let pin = document.getElementById('pin');


let moodSerch = 'Name';
let moodC_U = 'create';
let pinStatus = false;

let temp;


window.onscroll = function(){    
    if(scrollY >= 200){
        upbtn.classList.remove('visually-hidden');
    }
    else{
        upbtn.classList.add('visually-hidden');
    }
}

function toUp(){
    scroll({
        top:0,
        behavior:"smooth",
    })
}

let getStatus = () =>{
    for(let radio of status_){
        if (radio.checked) {
            return radio.value;
        }
    }
    return null;
}



let dataTask;
if(localStorage.tasks == null){
    dataTask = [];
}
else{
    dataTask = JSON.parse(localStorage.tasks);
}

showTasks();

let checkEmpty = () =>{
    if(taskName.value == '') return true;
    else return false;
}

let makeEmpty = () =>{
    taskName.value = "";
}

submit.onclick = function (){
    if(!checkEmpty()){
        let newTask = {
            name_ : taskName.value,
            status_ : getStatus().toLowerCase(),
            done : false,
            pin : pinStatus,
        }
        if(moodC_U == 'create'){
            if(pinStatus == true) dataTask.unshift(newTask);
            else dataTask.push(newTask);
        }else{
            Swal.fire({
                    title: 'Done',
                    text: 'Edit success',
                    icon: 'success',
                });
            dataTask[temp] = newTask;
            moodC_U = 'create';
            submit.innerHTML = 'ADD';
        }
        localStorage.setItem('tasks',JSON.stringify(dataTask));
    }else{
        Swal.fire({
                    title: 'ERROR',
                    text: 'Please, Enter the task name !',
                    icon: 'error',
                });
    }
    makeEmpty();
    showTasks();
}

function showTasks(){
    let task = ``;
    let i;
    dataTask.forEach((el,index)=>{
        task += `
        <tr>
                <td class="border-2 border-black p-1">${index+1}</td>
                <td class="border-2 border-black p-1">${dataTask[index].done ? `<s style="color: gray;">${dataTask[index].name_}</s>` : dataTask[index].name_}</td>
                <td class="border-2 border-black p-1">${dataTask[index].status_}</td>
                <td class="border-2 border-black p-1"><button id="done" onclick="doneItem(${index})" class="btn btn-success p-1 w-100 rounded-2xl text-black text-lg fw-bold">Done</button></td>
                <td class="border-2 border-black p-1"><button id="edit" onclick="upItem(${index})" class="btn btn-warning p-1 w-100 rounded-2xl text-black text-lg fw-bold">Edit</button></td>
                <td class="border-2 border-black p-1"><button id="del" onclick="delItem(${index})" class="btn btn-danger p-1 w-100 rounded-2xl text-black text-lg fw-bold">Del</button></td>
        </tr>
        `;
        i = index;
    });
    if(dataTask.length != 0){
        delsec.classList.remove("visually-hidden");
        totalItems.innerHTML = "Total Tasks : " + (i + 1);
    }
    else{
        delsec.classList.add("visually-hidden");
    }
    document.getElementById('tbody').innerHTML = task;
}

function delItem(i){
    Swal.fire({
                title: 'Are you sure to delete this item ?',
                text: "This will be deleted forever !!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No'
            }).then((result) => {
                    if (result.isConfirmed) {
                        dataTask.splice(i,1);
                        localStorage.setItem('tasks', JSON.stringify(dataTask));
                        showTasks();
                        Swal.fire({
                                title: 'Done',
                                text: 'deletion success',
                                icon: 'success',
                            });
                    }
                })
}

function upItem(i){
    moodC_U = 'update';
    scroll({
        top:0,
        behavior:"smooth",
    })
    taskName.value = dataTask[i].name_;
    // Set the radio button checked based on status_
    for(let radio of status_){
        if(radio.value === dataTask[i].status_){
            radio.checked = true;
        } else {
            radio.checked = false;
        }
    }
    submit.innerHTML = 'Edit';
    temp = i ;
}

function doneItem(i){
    if(dataTask[i].status_ !== 'Done'){
        dataTask[i].status_ = 'Done';
        dataTask[i].done = true;
    }
    else{
        dataTask[i].status_ = 'To Do';
        dataTask[i].done = false;
    }
    localStorage.setItem('tasks', JSON.stringify(dataTask));
    showTasks();
}

delAll.onclick = function(){
    Swal.fire({
                title: 'Are you sure to delete all items ?',
                text: "This will be deleted forever !!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Yes',
                cancelButtonText: 'No'
            }).then((result) => {
                    if (result.isConfirmed) {
                        localStorage.clear();
                        dataTask.splice(0);
                        showTasks();
                        delsec.classList.add("visually-hidden");
                        Swal.fire({
                                title: 'Done',
                                text: 'deletion success',
                                icon: 'success',
                            });
                    }
                })
}

let makePin = () =>{
    if(pinStatus != true){
        pin.classList.replace("fa-regular","fa-solid");
        pin.classList.add("text-warning");
        pinStatus = true;
    }
    else{
        pin.classList.replace("fa-solid","fa-regular");
        pin.classList.remove("text-warning");
        pinStatus = false;
    }
}

function getSearchMood(id){
    if(id == 'searchByName'){
        moodSerch = 'Name';
    }
    else{
        moodSerch = 'Status';
    }
    search.placeholder = 'Search By '+moodSerch;
    search.focus();
    search.value = '';
    showTasks();
}

function searchItem(value){
    let item = '';
    for(let i = 0; i < dataTask.length; i++){
        if(moodSerch == 'Name'){       
                if(dataTask[i].name_.includes(value)){
                    item += `
                        <tr>
                            <td class="border-2 border-black p-1">${i+1}</td>
                            <td class="border-2 border-black p-1">${dataTask[i].done ? `<s style="color: gray;">${dataTask[i].name_}</s>` : dataTask[i].name_}</td>
                            <td class="border-2 border-black p-1">${dataTask[i].status_}</td>
                            <td class="border-2 border-black p-1"><button id="done" onclick="doneItem(${i})" class="btn btn-success p-1 w-100 rounded-2xl text-black text-lg fw-bold">Done</button></td>
                            <td class="border-2 border-black p-1"><button id="edit" onclick="upItem(${i})" class="btn btn-warning p-1 w-100 rounded-2xl text-black text-lg fw-bold">Edit</button></td>
                            <td class="border-2 border-black p-1"><button id="del" onclick="delItem(${i})" class="btn btn-danger p-1 w-100 rounded-2xl text-black text-lg fw-bold">Del</button></td>
                        </tr>
                    `;
            }
        }
        else{
                if(dataTask[i].status_.includes(value.toLowerCase())){
                    item += `
                    <tr>
                            <td class="border-2 border-black p-1">${i+1}</td>
                            <td class="border-2 border-black p-1">${dataTask[i].done ? `<s style="color: gray;">${dataTask[i].name_}</s>` : dataTask[i].name_}</td>
                            <td class="border-2 border-black p-1">${dataTask[i].status_}</td>
                            <td class="border-2 border-black p-1"><button id="done" onclick="doneItem(${i})" class="btn btn-success p-1 w-100 rounded-2xl text-black text-lg fw-bold">Done</button></td>
                            <td class="border-2 border-black p-1"><button id="edit" onclick="upItem(${i})" class="btn btn-warning p-1 w-100 rounded-2xl text-black text-lg fw-bold">Edit</button></td>
                            <td class="border-2 border-black p-1"><button id="del" onclick="delItem(${i})" class="btn btn-danger p-1 w-100 rounded-2xl text-black text-lg fw-bold">Del</button></td>
                    </tr>
                `;
            }
        }
    }
    document.getElementById('tbody').innerHTML = item;
}
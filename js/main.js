let boxInp = document.querySelector('.box__inp');
let boxBtn = document.querySelector('.box__btn');
let list = document.querySelector('.box__list');


function add() {

    let listItem = document.createElement('li');
    listItem.classList.add('item');

    let listBtn = document.createElement('button');
    listBtn.classList.add('list__btn', 'remove');

    listItem.append(boxInp.value);
    boxInp.value = ''
    listBtn.innerHTML = 'x';
    listItem.append(listBtn);
    list.append(listItem);

    let removeBtn = document.querySelectorAll('.remove');

    removeBtn.forEach(removeBtns => {
        removeBtns.addEventListener('click', function () {
            this.parentElement.remove()
        })
    })

}


boxBtn.addEventListener('click', function () {

    if(boxInp.value !== '') {
        add()
    }
})




document.addEventListener('keydown', function (e) {
    if(boxInp.value !== '') {
        if(e.keyCode == 13) {
            add()
        }
    }
})





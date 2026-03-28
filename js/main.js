
let boxBtn = document.querySelector('.box__btn');
let boxInp = document.querySelector('.box__inp');
let list = document.querySelector('.box__list');

function add() {
    const li = document.createElement('li');
    li.classList.add('item');

    const btn = document.createElement('button');
    btn.classList.add('list__btn', 'remove');

    list.append(li);
    li.append(boxInp.value);
    boxInp.value = '';
    btn.textContent = 'x'
    li.append(btn);

    // console.log(btn);
    // console.log(li);

    let removes = document.querySelectorAll('.remove');

    removes.forEach(remove => {
        remove.addEventListener('click', function() {
            // console.log(this.parentElement);
            this.parentElement.remove();
        })
    });
}

boxBtn.addEventListener('click', function() {
    if(boxInp.value != '') {
        add()
    }
});

document.addEventListener('keydown', function(e) {
    // console.log(e);
    if(e.keyCode == 13 && boxInp.value != '') {
        add()   
    }
})








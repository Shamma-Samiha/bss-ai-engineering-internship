const button = document.querySelector('button');

const buttonClickHandler = event => {
  //alert('Button was clicked!');
  console.log(event);
};

const anotherButtonClickHandler = () => {
  console.log('This was clicked!');
};



// Adding& Removing Event Listner

const boundFn = buttonClickHandler.bind(this);

// button.addEventListener('click', boundFn);

/* setTimeout(() => {
  button.removeEventListener('click', boundFn);
}, 2000); */

// buttons.forEach(btn => {
//   btn.addEventListener('mouseenter', buttonClickHandler);
// });

// window.addEventListener('scroll', event => {
//   console.log(event);
// });

const form = document.querySelector('form');

form.addEventListener('submit', event => {
  event.preventDefault(); // Browser er preset default behavior k block kore
  console.log(event);  
});

// ................................................

const div = document.querySelector('div');

div.addEventListener('mouseenter', event => {
  console.log('CLICKED DIV');
  console.log(event);
});

button.addEventListener('click', function(event) {
  event.stopPropagation();
  console.log('CLICKED BUTTON');
  console.log(event);
  console.log (this); // 'this' points at the current target of this event
});

const listItems = document.querySelectorAll('li');
const list = document.querySelector('ul');

// listItems.forEach(listItem => { // pocha approach
//   listItem.addEventListener('click', event => {
//     event.target.classList.toggle('highlight');
//   });
// });

list.addEventListener('click', event => {
// event.target.classList.toggle('highlight');
  event.target.closest('li').classList.toggle('highlight');
// form.submit(); // list e click korle form submit hobe
  button.click();
});

















// Infinity Scrolling

/* let curElementNumber = 0;

function scrollHandler() { // Page er bottom position ber kora
    const distanceToBottom = document.body.getBoundingClientRect().bottom;

    if (distanceToBottom < document.documentElement.clientHeight + 150) { // ekhane 150 threshold
        const newDataElement = document.createElement('div');
        curElementNumber++;
        newDataElement.innerHTML = `<p>Element ${curElementNumber}</p>`;
        document.body.append(newDataElement);
    }
}
*/
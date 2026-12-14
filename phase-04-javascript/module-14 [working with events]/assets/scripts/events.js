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
  event.preventDefault();
  console.log(event);  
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
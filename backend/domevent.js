function createDOMELEMENT() {
    return{
        addEventlistner(eventName, callback) {
        };
        removeEventlistner(eventName, callback) {

        }
        
        dispatchEvent(eventName)
         {


    }
}
}
// create a DOM-like object  
const button = createDOMELEMENT();
button.addEventlistner('click', () => {
    console.log('Button clicked!');
});

//event listner
function handleClick() {
    console.log('Button clicked!');
}
button,addEventlistner('click', handleClick);


//triger event
button.dispatchEvent({
    type: 'click'
    detail:"Hellow form Node.js",
});

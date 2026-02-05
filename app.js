const parentu = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "children" }, [
    React.createElement("h1", {id : 'child1'} , 'I am child 1'),
    React.createElement("h1", {id : 'child2'} , 'I am child 2')
  ]),
);
 
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parentu)
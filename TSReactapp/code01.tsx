


import React from 'react';


// Components and props should be declared with 
// explicit types/interfaces to reinforce type safety and improve code readability.
// On définit le type de 'name' comme string pour éviter les erreurs d'exécution.
interface GreetingProps {
  name: string;
}


// Le typage empêche de passer un nombre ou un objet à la place d'une string.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name} !</div>;
};

//Exporter le composant

export default Greeting;
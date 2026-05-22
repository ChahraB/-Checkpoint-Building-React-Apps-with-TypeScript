

import React, { Component } from 'react';


// Même vide, cette interface documente l'intention et facilite l'ajout futur de props.
interface CounterProps {
  // Pas de props pour l'instant, mais l'interface est prête pour l'évolution
}


// Typer le state garantit que 'count' reste un nombre et évite les bugs silencieux.
interface CounterState {
  count: number;
}


// On passe les deux interfaces à Component<Props, State> pour la vérification statique.
class Counter extends Component<CounterProps, CounterState> {
  
 
  // L'annotation state: CounterState garantit la conformité avec l'interface.
  state: CounterState = {
    count: 0
  };

   // L'arrow function préserve le 'this' et évite les erreurs d'exécution classiques.
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };


  // ÉTAPE 7 : Rendu du composant
 
  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}


// ÉTAPE 8 : Exporter le composant

export default Counter;
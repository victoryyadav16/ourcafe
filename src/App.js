import React, { Component } from 'react';
import './App.css';
import HomePage from './HomePage';
import MenuPage from './MenuPage';
import CartPage from './Cart';
import PaymentPage from './Payment';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

class App extends Component {
  render() {
    return (
      <>
        <Router basename={process.env.PUBLIC_URL}>
          <div className="App">
            <Switch>
              <Route exact path="/" component={HomePage} />
              <Route path='/MenuPage' component={MenuPage} />   
              <Route path='/Cart' component={CartPage} />  
              <Route path='/Payment' component={PaymentPage} />             
            </Switch>
          </div>
        </Router>

      </>
    );
  }
}

export default App;

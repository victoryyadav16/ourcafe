import React, { Component } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import './MenuPage.css';
import HeaderComponent from './components/Header';
import FooterComponent from './components/Footer';
import PageBanner from './components/PageBanner';
class MenuPage extends Component {
	state = {
		isLaftPanActive: false,
		}
    constructor(props) {
        super();
        this.state = {
          // Takes active tab from props if it is defined there
          activeTab: props.activeTab || 1
        };
        
        // Bind the handleSelect function already here (not in the render function)
        this.handleSelect = this.handleSelect.bind(this);
      }
    render() {  
		const isOn = this.state.isLaftPanActive;  
      return (
		  <div className="pageWrapper">
		<HeaderComponent />
		<PageBanner />
        <div className="menu-box">
		<div className="container">
			<div className="row">
				<div className="col-lg-12">
					<div className="heading-title text-center">
						<h2>Special Menu</h2>
						<p>Lorem Ipsum is simply dummy text of the printing and typesetting</p>
					</div>
				</div>
			</div>
			
			<div className={isOn ? "inner-menu-box menushow" : "inner-menu-box menuhide"}>
			<div className={isOn ? "left" : "right"} onClick={() => this.setState({isLaftPanActive: !isOn})}></div>
      <div className="form-group selectSection col-3 pl-0">	 
		  <select className="form-control"><option>Select</option><option>Food</option><option>Drinks</option></select></div>
     <Tabs id="menuTabs" activeKey={this.state.activeTab} onSelect={this.handleSelect}>
                <Tab eventKey={1} title="All">
                <div className="row">
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
									
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Drinks 1</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 70 <a href="#" id="btnAddD1" className="btn btn-secondary btn-card">Add</a></h5>
										
										</div>
									  </div>
									  		
								</div>
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Drinks 2</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 100 <a href="#" id="btnAddD2" className="btn btn-secondary btn-card">Add</a>
										
										</h5>
										  
										</div>
									  </div>
									  		
								</div>
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Drinks 3</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 150 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  		
								</div>
								
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="nonVegIcon"></span>Special Lunch 1</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 150 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Lunch 2</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 180 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Lunch 3</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 250 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								

								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Dinner 3</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 250 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								
							
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Dinner 2</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 300 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								
								<div className="col-sm-6 col-md-4">
									<div className="card  mb-3">
										<div className="card-body">
										  <h4 className="card-title"><span className="vegIcon"></span>Special Dinner 3</h4>
										  <p className="card-text">Sed id magna vitae eros sagittis euismod.</p>
										  <h5>Rs. 250 <a href="#" className="btn btn-secondary btn-card">Add</a></h5>
										</div>
									  </div>
									  								
								</div>
								
								
							
							</div>

                </Tab>
                <Tab eventKey={2} title="Drinks">Tab 2 content</Tab>
                <Tab eventKey={4} title="Lunch">Tab 4 content is displayed by default</Tab>
                <Tab eventKey={5} title="Dinner">Tab 5 content</Tab>
            </Tabs>
           	</div>
		</div>
	</div>
	<FooterComponent />
	</div>
      );
    }
    handleSelect(selectedTab) {
        // The active tab must be set into the state so that
        // the Tabs component knows about the change and re-renders.
        this.setState({
          activeTab: selectedTab
        });
      }
  }
  
  export default MenuPage;
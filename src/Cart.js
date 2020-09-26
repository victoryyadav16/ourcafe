import React, { Component } from 'react';
import HeaderComponent from './components/Header';
import FooterComponent from './components/Footer';
import PageBanner from './components/PageBanner';
import './Cart.css';
class CartComponent extends Component {
    render() {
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
			
				<div className="row">
				  <div className="bootcards-list col-sm-12">
					  <div className="totalPrice">Total Price Rs. 470</div>
					<div className="panel panel-default">
					
					  <div className="list-group">
						<div className="list-group-item">
						  <div className="row">
							<div className="col-sm-9">
							  <h4 className="list-group-item-heading mb-0">Special Drinks 1</h4>
							  <p className="list-group-item-text mb-0">Rs. 70</p>
							  <form className="frmcontainer">
								<div className="value-button btndecrease ">-</div>
								<input type="number" className="txtinput" value={0} />
								<div className="value-button btnincrease">+</div>
								</form>
							</div>
						
						  </div>
						</div>
						<div className="list-group-item">
						  <div className="row">
							<div className="col-sm-9">
								<h4 className="list-group-item-heading mb-0">Special Lunch 1</h4>
								<p className="list-group-item-text mb-0">Rs. 150</p>
								<form className="frmcontainer">
									<div className="value-button btndecrease ">-</div>
									<input type="number" className="txtinput" value={0} />
									<div className="value-button btnincrease">+</div>
									</form>
							  </div>
							
						  </div>
						</div>
						<div className="list-group-item" >
						  <div className="row">
							<div className="col-sm-9">
								<h4 className="list-group-item-heading mb-0">Special Dinner 3</h4>
								<p className="list-group-item-text mb-0">Rs. 250</p>
								<form className="frmcontainer">
									<div className="value-button btndecrease ">-</div>
									<input type="number" className="txtinput" value={0} />
									<div className="value-button btnincrease">+</div>
									</form>
							  </div>
							 
						  </div>
						</div>
					  </div>
					</div>
					<div className="totalPrice">Total Price Rs. 470</div>
					<div className="btncontainer mt-2"><button className="btn btn-default btn-sm">Back to Menu</button><button className="btn btn-secondary btn-sm">Confirm Order</button></div>
				  </div>
				
				</div>
		</div>
	</div>
                <FooterComponent />
            </div>
        );
    }
}

export default CartComponent;
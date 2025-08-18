import React from 'react'

const textProp = {
    color: '#71716e',
    textAlign: 'left',
    fontSize: '1rem',
    lineHeight: '1.5'
};

const headingText = {
    textAlign : 'left',
    margin: '20px',
    marginBottom : '30px',
    fontWeight : '800'
};

const Faq = () => {
  return (
    <div>

        <div style={headingText}>
            <h2>Frequently Asked Questions</h2>
        </div>

      <div class="accordion accordion-flush" id="accordionFlushExample">


            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q1" aria-expanded="false" aria-controls="q1">
                How to order medicines online from Pharmula Pharmacy?
                </button>
                </h2>
                <div id="q1" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp} >Ordering medicines from Pharmula Pharmacy online medical store is quick and hassle-free. If you wish to purchase over-the-counter medicines or FMCG products, all you need to do is click on the ‘Buy Medicines’ section on the app/website and type the name of the product you wish to buy in the search box. Once you select the product, you can click on the ‘Add to Cart’ button and proceed to make the payment. Once your order has been confirmed, we will start prepping your order for home delivery.</div>
                </div>
            </div>

        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2" aria-expanded="false" aria-controls="q2">
                Is online medicine delivery safe?
                </button>
                </h2>
                <div id="q2" class="accordion-collapse collapse"  >
                    <div class="accordion-body" style={textProp}>Absolutely, the medicines/products sold through our platform are inspected thoroughly for their authenticity and quality. Also, while delivering the medicines, our team follows strict safety protocols to ensure only the top-notch products get delivered to you.</div>
                </div>
            </div>


        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3" aria-expanded="false" aria-controls="q3">
                How do I know if there is a delay in delivery?
                </button>
                </h2>
                <div id="q3" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>If, for any reason, your order is delayed, our team will contact you either through SMS, call or email and inform you of the same. You can also check the status of your order on the app/website by clicking on the ‘Order Status’ button.</div>
                </div>
            </div>

        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q4" aria-expanded="false" aria-controls="q4">
                How can I buy Pharmula Pharmacy products?
                </button>
                </h2>
                <div id="q4" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Besides walking into an Pharmula Pharmacy outlet and buying the medicines in person, you can purchase products from Pharmula Pharmacy on the Pharmula Pharmacy app or website. To do this, you will need to visit the app/website of Pharmula Pharmacy and click on the ‘Buy Medicines’ section.</div>
                </div>
            </div>

        
        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q5" aria-expanded="false" aria-controls="q5">
                Does Pharmula Pharmacy provide home delivery of medicines?
                </button>
                </h2>
                <div id="q5" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Yes , Pharmula pharmacy provides the fastest home delivery of medicines.</div>
                </div>
            </div>

        
        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q6" aria-expanded="false" aria-controls="q6">
                Can I order medicines without a prescription?
                </button>
                </h2>
                <div id="q6" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Any medicine that is marked ‘Rx’ on our platform (website, app), require a prescription without which it will not be dispensed. If you do not have a prescription but wish to purchase the ‘Rx’ marked medicines, you can click on the ‘Consult A Doctor’ tab to consult and obtain a prescription. Once you have the prescription, you can directly purchase medicines from Pharmula 24/7 by clicking on the ‘Order Meds & Tests’ tab. Please note that you do not need a prescription to buy over-the-counter (OTC) medicines.</div>
                </div>
            </div>

        
    

        </div>


    </div>
  )
}

export default Faq
